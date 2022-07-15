import { defineComponent, h, ref, PropType, computed, reactive } from 'vue';
import TransferProps, { TreeNode } from "./TransferProps"

const Transfer = defineComponent({
    name: "Transfer",
    props: TransferProps,
    emits: ['click'],
    setup(props, { slots, attrs, emit }) {
        const classNames = ['m-transfer']
        const inputValue = ref('')

        const componentAttrs = {
            class: classNames
        }

        const data = reactive({ selectedData: [] })
        /**
         * 移除选中项
         * @param i 索引
         * @param id id
         */
        const removeItem = (i: number, id: number | string) => {
            data.selectedData.splice(i, 1);
            console.log(props.data[0].checked = 'uncheck')
            // props.data = removeChecked(id, props.data);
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
        const removeChecked = (id, mulData) => {
            if (this.flat === 'mt') {
                if (this.linkage) {
                    /* 上下级联动 */
                    return this.linkageSetUpperAndLowerStatus(mulData, id, 'uncheck');
                }
                // 上下级不联动
                return mulData.map(d => {
                    if (d.id === id) {
                        d.checked = 'uncheck';
                    } else {
                        if (d.children && d.children.length) removeChecked(id, d.children);
                    }
                    return d;
                });
            }
            return mulData.map(d => {
                if (d.id === id) d.selected = false;
                return d;
            });
        }

        // 清空选中的数据
        const handleEmpty = () => {
            data.selectedData.splice(0)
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
        
        // 左侧tree勾选改变
        const treeChange = (selected: any) => {
            if (props.linkage) {
                // 联动
                data.selectedData = setSelectedData([], props.data)
            } else {
                // 不联动
                // lastStage为true表示只能选择末级，处理方式与不联动一样
                // if (checked === 'checked') {
                //     data.selectedData.push({ id, name: name });
                // } else {
                //     data.selectedData = data.selectedData.filter(d => d.id !== id);
                // }
            }
        }

        return () => {
            const transferSelectedList = data.selectedData.map((item, index) => {
                const { name, id } = item;
                return <li class={'m-transfer-selected-item'}>
                    <span>{name}</span>
                    <span class={'m-transfer-selected-item-clear'} onClick={removeItem.bind(this, index, id)}>删除</span>
                </li>
            })

            // 左侧选择
            const transferLeft = <div class={['m-transfer-main-child', 'm-transfer-left']}>
                <section class={'m-transfer-left-input'}>
                    <m-input placeholder={props.placeholder} v-model={inputValue.value}></m-input>
                </section>
                <section class={['m-transfer-left-content']}>
                    <m-tree data={props.data} multiple={true} onChange={treeChange}></m-tree>
                </section>
            </div>

            // 右侧头部区域
            const transferRightHead = <section class={['m-transfer-right-header', 'g-disabled-bg']}>
                <article class={'m-transfer-right-header-text'}>
                    已选
                    <span class={'m-transfer-right-header-text-number'}>{data.selectedData.length}</span>
                </article>
                <article class={['m-transfer-right-clear', 'disabled', 'm-transfer-right-clear-active']} onClick={handleEmpty.bind(this)}>清空</article>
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