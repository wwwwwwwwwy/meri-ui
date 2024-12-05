import {defineComponent, h, ref, PropType, computed, reactive, watch, nextTick, onMounted} from 'vue';
import {TreeNode, selectIds} from "./TransferProps"
import TransferProps from "./TransferProps"
import {IconMeriComponentCancel} from 'meri-icon'
import _ from 'lodash'
import {vEllipsis} from '../../utils/ellipsis'
import {useVirtualList, templateRef} from '@vueuse/core'

const Transfer = defineComponent({
    name: "Transfer",
    props: TransferProps,
    emits: ['change', 'update:modelValue', 'clear'],
    directives: {
        ellipsis: vEllipsis
    },
    setup(props, {slots, attrs, emit}) {
        const labelKey = attrs?.props?.label || 'name'

        // 帮助方法 - 处理数据
        const helpGetTreeData = (treeData: any[], result: any[]) => {
            treeData.forEach((item: any) => {
                let rItem = {
                    id: item.id,
                    [labelKey]: item[labelKey],
                    name: item[labelKey],
                } as any

                for (let key in item) {
                    if (key !== 'children') {
                        rItem[key] = item[key]
                    }
                }

                if (item.children) {
                    rItem.children = []
                    helpGetTreeData(item.children, rItem.children)
                }
                result.push(rItem)
            })
        }


        const treeProps = reactive({
            ...props,
            ...attrs,
            multiple: true,
            checkStrictly: !props.linkage,
            data: []
        })
        helpGetTreeData(props.data, treeProps.data)

        // 左侧树组件绑定的modelValue值
        let treeModelValue = ref([]) as any;
        let isNextTick = false;
        let isNeedSetDefault = true;

        const data = reactive({
            selectedData: [] as Array<TreeNode>,
            searchValue: '' as string,
            isSearchList: true as boolean
        })

        /*
         *   mt-多选树形结构
         *   mn-多选一维结构
         */
        const flat = computed(() => {
            const tree = props.data.some(item => item.children && item.children.length); // 判断数组是一维还是多维 返回true表示多维
            if (tree) return 'mt';
            return 'mn';
        })

        // 帮助 - 设置子集选中
        const helpSetChildrenChecked = (list: Array<TreeNode>) => {
            list.forEach(item => {
                item.checked = 'checked';
                !item.disabled && treeModelValue.value.push(item.id as string);
                item.children && helpSetChildrenChecked(item.children)
            })
        }

        //将树扁平化转为一维数组
        const flatten = (list: Array<TreeNode>, lv: number, parent: TreeNode | null) => {
            let arr: Array<TreeNode> = []
            list.forEach((node) => {
                arr.push(node)
                if (node.children && node.children.length) {
                    arr = [...arr, ...flatten(node.children, lv + 1, node)]
                }
            })
            return arr
        }
        // 树节点一维数组
        let nodeList = [] as Array<TreeNode>;

        /**
         * 获取父级的名称
         * @param parent 父级
         */
        const getParentName = (parent?: TreeNode | null): string => {
            if (!props.showAllLevels) return ''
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
        const setSelectedData = (data: Array<TreeNode>, tree: Array<TreeNode>,isTree = true): any => {
            tree.forEach(d => {
                if (!d.disabled) {
                    if (props.notNull) {
                        if (d.checked === 'checked' || d.checked === 'notNull') {
                            data.push({
                                id: d.id,
                                name: `${getParentName(d.parent)}${d.name}`
                            });
                        }
                    } else {
                        if (!(Array.isArray(d.children) && d.children.length)) {
                            if (d.checked === 'checked') {
                                data.push({
                                    id: d.id,
                                    name: `${getParentName(d.parent)}${d.name}`
                                });

                            }
                        }
                    }
                }
                if (isTree && d.children && d.children.length) setSelectedData(data, d.children);
            });
            return data;
        }

        // 设置右侧选中 - 用于setRightSelectDataFilter=false的情况
        const setRightSelectDataFilter = (list: Array<TreeNode>): any => {
            if (Array.isArray(list) && list.length) {
                list.forEach(row => {
                    // 末级节点
                    if (!(row.children && row.children.length)) {
                        if (row?.checked === 'checked') {
                            data.selectedData.push({id: row.id, name: `${getParentName(row.parent)}${row.name}`});
                        } else {
                            data.selectedData = data.selectedData.filter(d => d.id !== row?.id);
                        }
                    } else {
                        setRightSelectDataFilter(row.children)
                    }
                })
            }
        }

        // 帮助方法 - 设置右侧选中项
        const helpGetSelected = (list: Array<TreeNode>, leftAndRightLinkage = props.leftAndRightLinkage) => {
            if (Array.isArray(list)) {
                list.forEach((row: TreeNode) => {
                    if (!row) return;
                    if (props.linkage) {
                        // 联动
                        if (leftAndRightLinkage) {
                            data.selectedData = setSelectedData([], treeProps.data)
                        } else {
                            setRightSelectDataFilter([row])
                        }
                    } else {
                        // 不联动
                        // lastStage为true表示只能选择末级，处理方式与不联动一样

                        if (row?.checked === 'checked') {
                            data.selectedData.push({id: row.id, name: `${getParentName(row.parent)}${row.name}`});
                        } else {
                            data.selectedData = data.selectedData.filter(d => d.id !== row?.id);
                        }
                    }
                })
            }
        }

        // 帮助方法 - 设置默认选中项
        const helpSetDefaultValue = (leftAndRightLinkage = props.leftAndRightLinkage) => {
            debugger
            if (Array.isArray(props.modelValue) && props.modelValue.length) {
                // treeModelValue = _.cloneDeep(props.modelValue);
                let selectedRows = nodeList.filter(o => (props.modelValue.includes(o.id as string)))
                treeModelValue.value = props.modelValue
                // 设置子集选中
                // props.linkage && helpSetChildrenChecked(selectedRows)
                nextTick(() => {
                    // 设置右侧选中
                    // leftAndRightLinkage && helpGetSelected(selectedRows, leftAndRightLinkage)

                    if(leftAndRightLinkage) {
                        data.selectedData = setSelectedData([], selectedRows,false)
                    }

                    isNextTick = true;
                })
            } else {
                isNextTick = true;
                handleEmpty(null)
            }
        }

        /**
         * 左侧tree勾选改变
         * @param selected 全部选中的数据
         * @param row 当前选中的数据
         */
        const treeChange = (selected: any, row: TreeNode) => {
            if (Array.isArray(row)) return;
            helpGetSelected([row])
            if (isNextTick) {
                emit('update:modelValue', data.selectedData.map(o => o.id))
                isNeedSetDefault = false;
            }
            emit("change", row, data.selectedData)
        }

        // 清空选中的数据
        const handleEmpty = (event: any) => {
            if (!data.selectedData.length) return;

            if (flat.value === 'mt') {
                setMulDataUncheck(treeProps.data)
            } else {
                setMulDataUnSelected(treeProps.data);
            }
            data.selectedData = []
            isNeedSetDefault = false
            treeModelValue.value = []

            if(event) {
                emit('update:modelValue', [])
                emit("clear", event)
            }
        }

        // 设置树形结构全部取消选中
        const setMulDataUncheck = (data: Array<TreeNode>) => {
            data.forEach(d => {
                if (!d.disabled) {
                    d.checked = 'uncheck';
                    if (d.children && d.children.length) {
                        setMulDataUncheck(d.children);
                    }
                }

                return d;
            });
        }

        // 设置一维结构全部取消选中
        const setMulDataUnSelected = (data: Array<TreeNode>) => {
            data.forEach(d => {
                !d.disabled && (d.checked = 'uncheck');
                return d;
            });
        }

        /**
         * 移除选中项
         * @param i 索引
         * @param row 当前项
         */
        const removeItem = (i: number, row: TreeNode) => {
            data.selectedData.splice(i, 1);
            const tIndex = treeModelValue.value.findIndex(id => id === row.id)
            if (tIndex > -1) {
                treeModelValue.value.splice(tIndex, 1)
            }

            removeChecked(row, treeProps.data);
            isNeedSetDefault = false;
            emit('update:modelValue', data.selectedData.map(o => o.id));
            emit("change", row, data.selectedData);
        }

        /**
         * 取消树形结构选中的项
         * @param id 需要取消选中的id
         * @param mulData 数据
         * @return {*}
         */
        const removeChecked = (row: TreeNode, mulData: Array<TreeNode>) => {
            const {id} = row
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
                        if (d.children && d.children.length) removeChecked(row, d.children);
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
         * 改变tree的checked状态
         * @param data
         * @return {string}
         * @constructor
         */
        const ChangeStatus = (data: Array<TreeNode>) => {
            let checked = '';
            // 去除所有disabled状态的数据
            const dataArr = data.filter(d => !d.disabled);
            if (dataArr.every(d => d.checked === 'checked')) {
                checked = 'checked';
            } else if (dataArr.every(d => d.checked === 'uncheck')) {
                checked = 'uncheck';
            } else {
                checked = 'notNull';
            }
            return checked;
        };

        // 改变父级的勾选状态
        const changeParentStatus = (parentData: TreeNode) => {
            parentData.checked = ChangeStatus(parentData.children || [])
            if (parentData.parent && parentData.children) {
                changeParentStatus(parentData.parent)
            }
        }

        // 需要设置的子级状态
        const changeChildrenStatus = (childrData: TreeNode) => {
            if (childrData.children && childrData.children.length) {
                childrData.children.forEach(item => {
                    item.checked = 'uncheck';
                    changeChildrenStatus(item)
                })
            } else {
                changeParentStatus(childrData.parent || [])
            }
        }

        /**
         * 联动-设置上下级状态
         * @param mulData 需要遍历的数据
         * @param id 当前被移除选中的id
         * @param cStatus 需要设置的子级状态
         */
        const linkageSetUpperAndLowerStatus = (mulData: Array<TreeNode>, id: selectIds | undefined, cStatus?: string) => {
            let nodeData = {} as TreeNode
            // 改变删除项的勾选状态
            nodeList.forEach(nodeItem => {
                if (id === nodeItem.id) {
                    nodeItem.checked = cStatus;
                    nodeData = nodeItem;
                }
            })

            // 当返回半选状态时
            if (props.notNull) {
                changeChildrenStatus(nodeData)
            } else {
                // 改变父级勾选状态
                changeParentStatus(nodeData.parent || [])
            }

            props.leftAndRightLinkage && (data.selectedData = setSelectedData([], mulData))
            console.log("treeModelValue:", treeModelValue)
        }


        const changeSearch = () => {
            if (data.searchValue.trim() !== '') {
                const filterList = nodeList.filter(item => (item.name + '')?.includes(data.searchValue));
                data.isSearchList = props.lastStage ? filterList.some(item => !(item.children && item.children.length)) : !!filterList.length;
            } else {
                data.isSearchList = true
            }
        }

        // 1. 监听数据变化
        watch(() => props.data, (newData) => {
            // treeProps.data = _.cloneDeep(newData);
            debugger
            treeProps.data = []
            helpGetTreeData(newData, treeProps.data)

            nodeList = flatten(treeProps.data, 0, null);
            helpSetDefaultValue();
        }, {deep: true, immediate: true})

        // 2. 监听选中项变化
        watch(() => props.modelValue, (newValue, oldValue) => {
            debugger
            // 通过内部操作更新的modelValue值，不需要再执行一遍
            if (!isNeedSetDefault) {
                isNeedSetDefault = true;
                return;
            }
            helpSetDefaultValue(true);
            // isNeedSetDefault = true;
        })

        // 虚拟滚动 - start
        const rightList = computed(() => {
            return data.selectedData
        })

        const virtualListData = useVirtualList(
            rightList,
            {
                // Keep `itemHeight` in sync with the item's row.
                itemHeight: 38,
            },
        )

        const virtualRef = templateRef<any>('virtualRef', null)
        const {containerProps: {ref: containerRef}} = virtualListData

        onMounted(() => {
            containerRef.value = virtualRef.value?.boxRef
        })

        // 虚拟滚动 - end

        return () => {
            const transferSelectedList = data.selectedData.map((item, index) => {
                const {name, id} = item;
                return <li class={'m-transfer-selected-item'}>
                    <span
                        class="m-transfer-selected-item__text"
                        v-ellipsis
                    >{name}</span>
                    <IconMeriComponentCancel
                        class={'m-transfer-selected-item-clear'}
                        onClick={() => removeItem(index, item)}
                        hoverColor={'#246fe5'}
                    />
                </li>
            })

            // 左侧选择
            const transferLeft = <div class={['m-transfer-main-child', 'm-transfer-left']}>
                <section class={'m-transfer-left-input'}>
                    <mInput
                        width="200"
                        prefix-icon="IconMeriActionSearch"
                        placeholder={props.placeholderSearch}
                        clearable={true}
                        v-model={data.searchValue}
                        onInput={changeSearch}
                        onClear={changeSearch}
                    />
                    {slots.leftFilter ? slots.leftFilter() : ''}
                </section>
                <div
                    class={['m-transfer-left-content']}
                    style="display: flex;     align-items: center;"
                >
                    <m-scrollbar
                        ref="Mscrollbar"
                        class="transfer-scroll-box"
                    >
                        {data.isSearchList ?
                            <mTree
                                {...treeProps}
                                filterValue={data.searchValue}
                                onChange={treeChange.bind(this)}
                                v-model={treeModelValue.value}
                            >
                                {{...slots}}
                            </mTree>
                            : <div class="no-data">暂无内容</div>}
                    </m-scrollbar>
                    {/* <m-illustration title="没有找到任何内容" type="noSearchResult" size="small"></m-illustration> */}
                </div>
            </div>

            // 右侧头部区域
            const transferRightHead = <section class={['m-transfer-right-header']}>
                <div>
                    {
                        slots.selectedCount ? slots.selectedCount() : <article class={'m-transfer-right-header-text'}>
                            已选
                            <span class={'m-transfer-right-header-text-number'}>{data.selectedData.length}</span>
                        </article>
                    }
                </div>
                <m-button
                    type="link"
                    size="medium"
                    disabled={!data.selectedData.length}
                    onClick={handleEmpty}
                >清空
                </m-button>
            </section>

            // 右侧虚拟列表
            const {list, containerProps, wrapperProps} = virtualListData
            const {ref, ...others} = containerProps
            const containerPropsCopy = ref.value ? {...others} : {}
            const wrapperPropsCopy = ref.value ? {...wrapperProps.value} : {}
            const transferSelectedListBodyVirtual = (
                <m-scrollbar
                    ref="virtualRef"
                    {...containerPropsCopy}
                    class={'m-transfer-selected-body'}>
                    <div {...wrapperPropsCopy}>
                        {list.value.map((item: any) => {
                            return <div class={'m-transfer-selected-item'}>
                                    <span
                                        class="m-transfer-selected-item__text"
                                        v-ellipsis
                                    >{item.data.name}</span>
                                <IconMeriComponentCancel
                                    class={'m-transfer-selected-item-clear'}
                                    onClick={() => removeItem(item.index, item.data)}
                                    hoverColor={'#246fe5'}
                                />
                            </div>
                        })}
                    </div>
                </m-scrollbar>
            )

            // 右侧选中内容
            const transferSelectedListBody =
                <div class={'m-transfer-selected-body'}>
                    <m-scrollbar
                        ref="Mscrollbar"
                        class="transfer-scroll-box"
                    >
                        <ul class={'m-transfer-selected-list'}>
                            {transferSelectedList}
                        </ul>
                    </m-scrollbar>
                </div>

            // 右侧展示
            const transferRight = <div class={['m-transfer-main-child', 'm-transfer-right']}>
                {transferRightHead}
                {props.virtual ? transferSelectedListBodyVirtual : transferSelectedListBody}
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