import { defineComponent, h, ref, PropType, computed, reactive } from 'vue';
import TransferProps, { TreeNode } from "./TransferProps"

const Transfer = defineComponent({
    name: "Transfer",
    props: TransferProps,
    emits: ['click'],
    setup(props, { slots, attrs, emit }) {
        const inputValue = ref('')

        const treeProps = {
            data: props.data,
            multiple: true,
            linkage: props.linkage,
            lastStage: props.lastStage
        }

        const data = reactive({ selectedData: [] as Array<TreeNode> })
        /*
         *   mt-多选树形结构
         *   mn-多选一维结构
         */
        const flat = computed(() => {
            const tree = props.data.some(item => item.children && item.children.length); // 判断数组是一维还是多维 返回true表示多维
            if (tree) return 'mt';
            return 'mn';
        })

        /** 
         * 左侧tree勾选改变
         * @param selected 全部选中的数据
         * @param row 当前选中的数据
         */
        const treeChange = (selected: any, row: TreeNode) => {
            if (props.linkage) {
                // 联动
                data.selectedData = setSelectedData([], props.data)
            } else {
                // 不联动
                // lastStage为true表示只能选择末级，处理方式与不联动一样
                if (row.checked === 'checked') {
                    data.selectedData.push({ id: row.id, name: `${getParentName(row.parent)}${row.name}` });
                } else {
                    data.selectedData = data.selectedData.filter(d => d.id !== row.id);
                }
            }
        }


        // 清空选中的数据
        const handleEmpty = () => {
            if (flat.value === 'mt') {
                setMulDataUncheck(props.data)
            } else {
                setMulDataUnSelected(props.data);
            }
            data.selectedData = []
        }

        // 设置树形结构全部取消选中
        const setMulDataUncheck = (data: Array<TreeNode>) => {
            data.forEach(d => {
                d.checked = 'uncheck';
                if (d.children && d.children.length) {
                    setMulDataUncheck(d.children);
                }
                return d;
            });
        }

        // 设置一维结构全部取消选中
        const setMulDataUnSelected = (data: Array<TreeNode>) => {
            data.forEach(d => {
                d.checked = 'uncheck';
                return d;
            });
        }

        /**
         * 移除选中项
         * @param i 索引
         * @param id id
         */
        const removeItem = (i: number, id: number | string) => {
            data.selectedData.splice(i, 1);
            removeChecked(id, props.data);
            // 取消搜索的数据被选中
            // const sd = searchData;
            // if (sd && sd.length) {
            //     if (this.flat === 'mt') {
            //         searchData = this.removeSearchDataChecked(id, 'lId', sd);
            //     } else {
            //         searchData = this.removeSearchDataChecked(id, 'id', sd);
            //     }
            // }
        }

        /**
         * 取消树形结构选中的项
         * @param id 需要取消选中的id
         * @param mulData 数据
         * @return {*}
         */
        const removeChecked = (id: number | string, mulData: Array<TreeNode>) => {
            if (flat.value === 'mt') {
                if (props.linkage) {
                    /* 上下级联动 */
                    return linkageSetUpperAndLowerStatus(mulData, id, 'uncheck');
                }
                // 上下级不联动
                mulData.forEach(d => {
                    if (d.id === id) {
                        d.checked = 'uncheck';
                    } else {
                        if (d.children && d.children.length) removeChecked(id, d.children);
                    }
                    return d;
                });
            } else {
                mulData.forEach(d => {
                    if (d.id === id) {
                        d.checked = 'uncheck';
                    }
                    return d;
                });
            }
        }

        /**
         * 联动-设置上下级状态
         * @param mulData 需要遍历的数据
         * @param id 当前被移除选中的id
         * @param cStatus 需要设置的子集状态
         */
        const linkageSetUpperAndLowerStatus = (mulData: Array<TreeNode>, id: number | string, cStatus: string) => {
            const tileData = TileTool([], JSON.parse(JSON.stringify(mulData)), '-1');
            // 通过子级id查找父级数据
            const parentIds = GetParentIdById([], id, tileData);

            // 设置子项取消选中
            const data = this.recursionMulData(mulData, id, cStatus);
            // 接收父级数据
            const pArr = this.getParentData([], data, parentIds);
            // 设置父级checked状态
            pArr.forEach(d => {
                if (d.children && d.children.length) {
                    d.checked = ChangeStatus(d.children);
                }
            });
            // 设置选中的数据
            this.selectedData = this.setSelectedData([], data);
            return data;
        }

        /** 
         * 获取父级的名称
         * @param 父级 
         */
        const getParentName = (parent?: Array<TreeNode>): string => {
            if (parent) {
                return `${getParentName(parent.parent)}${parent.name}/`;
            }
            return '';
        }

        /**
         * 联动-设置选中的数据
         * @param data 接收的结果
         * @param tree 遍历列表
         */
        const setSelectedData = (data: Array<TreeNode>, tree: Array<TreeNode>): any => {
            tree.forEach(d => {
                if (!d.disabled) {
                    if (props.notNull && props.returnParentNode) {
                        if (d.checked === 'checked' || d.checked === 'notNull') {
                            data.push({
                                id: d.id,
                                name: d.name
                            });
                        }
                    } else {
                        if (!d.children) {
                            if (d.checked === 'checked') {
                                data.push({
                                    id: d.id,
                                    name: d.name
                                });
                            }
                        }
                    }
                }
                if (d.children && d.children.length) setSelectedData(data, d.children);
            });

            return data;
        }



        return () => {
            const transferSelectedList = data.selectedData.map((item, index) => {
                const { name, id } = item;
                return <li class={'m-transfer-selected-item'}>
                    <span>{name}</span>
                    <span class={'m-transfer-selected-item-clear'} onClick={() => removeItem(index, id)}>删除</span>
                </li>
            })

            // 左侧选择
            const transferLeft = <div class={['m-transfer-main-child', 'm-transfer-left']}>
                <section class={'m-transfer-left-input'}>
                    <m-input placeholder={props.placeholder} v-model={inputValue.value}></m-input>
                </section>
                <section class={['m-transfer-left-content']}>
                    <m-tree onChange={treeChange} {...treeProps}></m-tree>
                </section>
            </div>

            // 右侧头部区域
            const transferRightHead = <section class={['m-transfer-right-header', 'g-disabled-bg']}>
                <article class={'m-transfer-right-header-text'}>
                    已选
                    <span class={'m-transfer-right-header-text-number'}>{data.selectedData.length}</span>
                </article>
                <article class={['m-transfer-right-clear', 'disabled', 'm-transfer-right-clear-active']} onClick={() => handleEmpty()}>清空</article>
            </section>

            // 右侧选中内容
            const transferSelectedListBody = <div class={'m-transfer-selected-body'}>
                <ul class={'m-transfer-selected-list'}>
                    {transferSelectedList}
                </ul>
            </div>

            // 右侧展示
            const transferRight = <div class={['m-transfer-main-child', 'm-transfer-right']}>
                {transferRightHead}
                {transferSelectedListBody}
            </div>

            return (
                <div class={'m-transfer'}>
                    <div class={'m-transfer-main'}>
                        {transferLeft}
                        {transferRight}
                    </div>
                </div>
            )
        }
    }
})
export default Transfer;