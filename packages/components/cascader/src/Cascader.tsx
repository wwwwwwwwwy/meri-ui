// @ts-nocheck
/*
 * @Description: 级联选择器
 */
import {
    defineComponent,
    h,
    PropType,
    ref,
    reactive,
    Teleport,
    Transition,
    computed,
    watch,
    nextTick,
    inject
} from 'vue'
import {CascaderProps, Trigger} from './CascaderProps'
import {templateRef, onClickOutside, useTemplateRefsList, useVirtualList, useDebounceFn} from '@vueuse/core'
import {
    IconMeriComponentArrowDown,
    IconMeriComponentChevronRight,
    IconMeriComponentCancel,
    IconMeriComponentButtonGrey
} from 'meri-icon'
import 'meri-icon/lib/style.css'
import MCheckbox from '../../checkbox'
import MPopover from '../../popover'
import MButton from '../../button'
import MScrollbar from "../../scrollbar"
import _ from 'lodash'
import {FormItemContextKey} from '../../utils/injectionKey'
import {vEllipsis} from '../../utils/ellipsis'
import Popover from "../../popover/src/Popover";
import MSelectHeader from '../../selectHeader/src/SelectHeader'

const Cascader: any = defineComponent({
    name: 'Cascader',
    inheritAttrs: false,
    props: CascaderProps,
    emits: ['change', 'expandChange', 'clear', 'removeTag', 'visibleChange', 'focus', 'blur', 'update:modelValue'],
    components: {
        IconMeriComponentArrowDown,
        IconMeriComponentChevronRight,
        IconMeriComponentCancel,
        MCheckbox,
        MPopover,
        MButton
    },
    directives: {
        ellipsis: vEllipsis
    },
    setup(props, {slots, attrs, emit}) {

        const FormItemContext = inject(FormItemContextKey, undefined)
        // 当前组件
        const target = templateRef<HTMLElement>('target', null)
        const refTrigger = templateRef<HTMLElement>('trigger', null)
        // 当前显示的弹窗
        const refPopup = templateRef<HTMLElement>('popup', null)

        // 私有的展开收齐状态
        const selfOpen = ref(false)

        // 绑定数据的平铺结构
        let optionFlatList: any = ref([])
        // 帮助方法 - 处理数据
        const helpGetTreeData = (treeData: any[], parent: any, level: 0) => {
            treeData.forEach((item: any) => {
                item.level = level
                // 父级节点
                item.parent = parent
                // 多选是否选中
                props.multiple && (item.checked = 'uncheck')
                // 处理自定义key
                item.id = props.valueKey ? item[props.valueKey] : item.id
                item.name = props.labelKey ? item[props.labelKey] : item.name
                item.children = props.childrenKey ? item[props.childrenKey] : item.children
                // 加载中
                item.loading = false
                // 是否是叶子节点
                item.isLeaf = false
                // selectHeader组件需要展示的字段
                item.showName = item.name
                if (Array.isArray(item.children) && !!item.children.length) {
                    // item.isLeaf = false
                    helpGetTreeData(item.children, item, level + 1)
                }
                // 获取平铺结构数据
                optionFlatList.value.push(item)
            })
        }

        // 选中的数据
        let inputValue = ref('')
        // 当前选中的数据Id
        let selectId = ref('')
        // 获取当前选中节点的所有父节点id：用于显示选中态
        let selectParentIds: any = ref([])
        // 获取当前选中节点的所有父节点id：用于显示选中态 - clone - 用于关闭时重新赋值
        let selectParentIdsClone: any = ref([])
        // 初始化数据
        let itemList: any = reactive([_.cloneDeep(props.options)])
        // 多选选中项
        let multipleSelected: any = ref([])
        // 多选选中项 - 有确认按钮 - 临时存储
        let multipleSelectedHasConfirm: any = ref([])
        // watch中，是否需要更新选中值
        let isNeedRefreshWatch: any = ref(true)
        // 是否Hover选中的input框
        let isHoverInput = ref(false)
        // 搜索结果列表
        let searchResult = ref([])
        // 输入的搜索值
        let searchInputValue = ref(inputValue.value)
        // selectHeader组件绑定值
        let selectHeaderValue = ref([])

        /*计算属性 -- start*/
        // 是否是从右向左显示
        let isFromRight = computed(() => {
            return false
            // return props.placement && props.placement.toLowerCase().includes('left')
        })

        let checkedAllStatus = computed(() => {
            // 是否全选
            const isAllChecked = optionFlatList.value.every((o: any) => o.checked === 'checked');
            const isAllUnchecked = optionFlatList.value.every((o: any) => o.checked === 'uncheck');
            return isAllChecked ? 'checked' : (isAllUnchecked ? 'uncheck' : 'notNull')
        })
        /*计算属性 - end*/

        // 帮助方法 - 拼接父级路径
        const helpGetFullPath = (data: any, result: any[]) => {
            result.push({id: data.id, name: data.name})
            if (data.parent) {
                helpGetFullPath(data.parent, result)
            }
        }

        // 帮助方法 - 获取父节点所有子集
        const helpGetChildrenNodes = (data: any, result: any[]) => {
            if (Array.isArray(data.children) && data.children.length) {
                result.push(data.children)
            }
            if (data.parent) {
                helpGetChildrenNodes(data.parent, result)
            }
        }

        // 帮助方法 - 多选tags删除、新增
        const helpSetTagsData = (item: any) => {

            const selectedData = props.hasConfirm && props.multiple ? multipleSelectedHasConfirm.value : multipleSelected.value
            const index = selectedData.findIndex((o: any) => o.id === item.id)
            if (item.checked === 'checked') {
                let fullPath: [] = []
                helpGetFullPath(item, fullPath)
                let fullPathText = fullPath
                    .map((o: any) => o.name)
                    .reverse()
                    .join(props.rangeSeparator);

                (props.checkStrictly || !(Array.isArray(item.children) && item.children.length)) && index < 0 &&
                selectedData.push(Object.assign(_.cloneDeep(item), {
                    name: props.showAllLevels ? fullPathText : item.name,
                    showName: props.showAllLevels ? fullPathText : item.name
                }))

            } else {
                selectedData.splice(index, 1)
            }
        }

        // 帮助方法 - 更改所有子级的选中状态
        const helpSetChildrenChecked = (treeData: any, value: any) => {
            if (Array.isArray(treeData) && treeData.length) {
                treeData.forEach(o => {
                    if (!o.disabled) {
                        o.checked = value
                        helpSetTagsData(o)
                        if (Array.isArray(o.children)) {
                            helpSetChildrenChecked(o.children, value)
                        }
                    }
                })
            }
        }

        // 帮助方法 - 更改所有父级的选中状态
        const helpSetParentChecked = (treeData: any[], parent: any) => {
            // 取消选中(子集全部取消选中)、半选（子集有选中但未全选）、选中（子集全部选中）
            if (Array.isArray(treeData) && treeData.length) {
                if (treeData.every(child => child.checked === 'uncheck')) {
                    parent.checked = 'uncheck'
                } else if (treeData.every(child => child.checked === 'checked')) {
                    parent.checked = 'checked'
                } else {
                    parent.checked = 'notNull'
                }
                parent.parent && helpSetParentChecked(parent.parent.children, parent.parent)
            }
        }

        // 帮助方法 - 设置默认选中项
        const helpSetDefaultValue = (selectValue = props.modelValue, isNeedClear = false) => {
            if (selectValue) {
                if (props.multiple) {
                    // 多选
                    optionFlatList.value.forEach((o: any) => {
                        if (Array.isArray(selectValue) && selectValue.includes(o.id)) {
                            o.checked = 'checked'
                            let fullPath: [] = []
                            helpGetFullPath(o, fullPath)
                            let fullPathText = fullPath
                                .map((o: any) => o.name)
                                .reverse()
                                .join(props.rangeSeparator)
                            if (!multipleSelected.value.find(item => item.id === o.id)) {
                                multipleSelected.value.push(Object.assign(_.cloneDeep(o), {
                                    name: props.showAllLevels ? fullPathText : o.name,
                                    showName: props.showAllLevels ? fullPathText : o.name,
                                }))
                            }
                            o.parent && helpSetParentChecked(o.parent.children, o.parent)
                        }
                    })
                    selectHeaderValue.value = multipleSelected.value
                } else {
                    // 单选
                    const selectItem = optionFlatList.value.find((o: any) => o.id === selectValue)
                    if (selectItem) {
                        // 1.input框数据回显
                        let fullpath: any = []
                        helpGetFullPath(selectItem, fullpath)
                        let fullPathText = fullpath
                            .map((o: any) => o.name)
                            .reverse()
                            .join(props.rangeSeparator)

                        inputValue.value = props.showAllLevels ? fullPathText : selectItem.name
                        selectItem.showName = inputValue.value

                        // 2. 设置选中状态
                        selectParentIds.value = fullpath.map((o: any) => o.id)
                        selectParentIdsClone.value = _.cloneDeep(selectParentIds.value)
                        // 3. 展开到选中项
                        let resultList = []
                        helpGetChildrenNodes(selectItem, resultList)
                        !isFromRight.value && resultList.reverse()
                        if (!itemList.some(item => _.isEqual([item], resultList))) {
                            isFromRight.value
                                ? (itemList = resultList.concat(itemList))
                                : (itemList = itemList.concat(resultList))
                        }

                        itemList = reactive(itemList)
                        selectHeaderValue.value = [selectItem]

                    }
                }
            } else {
                isNeedClear && handleClear(false)
            }
        }

        // 帮助方法 - 初始化数据
        const helpSetDataInit = (newData: Array<any>, isRetainSelectId: boolean) => {
            optionFlatList.value = []
            multipleSelected.value = []
            !isRetainSelectId && (selectId.value = '')
            let newDataList = _.cloneDeep(newData)
            helpGetTreeData(newDataList, null, 0)
            itemList = reactive([newDataList])
        }

        // 帮助方法 - 单选选中回填
        const helpSetSingleSelect = (item: any, close = false) => {
            if (!props.multiple) {
                let fullpath: any = []
                helpGetFullPath(item, fullpath)
                props.showAllLevels
                    ? (inputValue.value = fullpath
                        .map((o: any) => o.name)
                        .reverse()
                        .join(props.rangeSeparator))
                    : (inputValue.value = item.name)
                item.showName = inputValue.value
                selectHeaderValue.value = [item]
                // 单选 - 触发选中事件
                emit('update:modelValue', item.id)
                emit('change', item, event)
                nextTick(() => {
                    FormItemContext && FormItemContext?.validate('change').catch(() => {
                    })
                })
                // 获取当前选中项所有父级id列表
                selectParentIdsClone.value = fullpath.map((o: any) => o.id)
                // 关闭下拉框
                close && (selfOpen.value = false)
            }
        }

        // 事件 - 点击显示子级
        const handleClick = async (item: any, level: number, event: Event) => {
            //0.有子集、hover方式触发、仅末级可选点击事件失效
            if (Array.isArray(item?.children) && item.children?.length && props.trigger === Trigger.HOVER && !props.checkStrictly) return
            // if (item.disabled) return
            if (Array.isArray(itemList)) {
                // 1. 删除已有的展开项
                isFromRight.value ? itemList.splice(0, level) : itemList.splice(level + 1)
                // 懒加载
                if (props.loadData && !(Array.isArray(item.children) && item.children.length) && !item.isLeaf) {
                    // 多选时，仅支持末级可选、子父级不联动的情况
                    if (props.multiple && !props.checkStrictly) return
                    if (!item.isLeaf) {
                        item.loading = true;
                        await props.loadData([item])
                        item.loading = false;
                        if (Array.isArray(item.children) && item.children) {
                            itemList.push(item.children.map((child: any) => (Object.assign(child, {parent: item}))))
                            // 1. 任何一级都可选，选中回填
                            if (props.checkStrictly) {
                                helpSetSingleSelect(item)
                            }
                        } else {
                            // 2. 末级选中回填
                            item.isLeaf = true
                            helpSetSingleSelect(item)
                        }
                    }
                } else {
                    // 2. 展开子节点:(1)有子节点；&& (2)仅末级可选；&& (3)点击触发展开； || (4)禁用
                    // 是否有子集
                    const isHasChildren = Array.isArray(item.children) && item.children.length
                    // 补充：多选、末级，点击整行选中
                    if (props.multiple && !isHasChildren) {
                        item.checked = item.checked === 'uncheck' ? 'checked' : 'uncheck'
                        handleCheckChange(item, event)
                    }

                    //0.有子集、hover方式触发、仅末级可选点击事件失效
                    if (isHasChildren && props.trigger === Trigger.HOVER && !props.checkStrictly) return
                    if (!isHasChildren && (item.disabled || props.multiple)) return
                    if (
                        isHasChildren &&
                        !props.checkStrictly &&
                        props.trigger === Trigger.CLICK ||
                        props.multiple ||
                        item.disabled
                    ) {
                        // 2.1 从右往左;2.2 从左往右
                        isFromRight.value ? itemList.unshift(item.children) : itemList.push(item.children)
                        // 事件 - 展开子节点
                        emit('expandChange', item, event)
                    } else {
                        //3. 叶子节点/可选中的非叶子节点，带着父级路径回显到input框中
                        if (!props.multiple) {
                            helpSetSingleSelect(item, true)
                        }
                        selectId.value = item.id
                        isNeedRefreshWatch.value = false
                    }

                }
                // 获取当前选中项所有父级id列表
                // 获取完整路径
                let fullpath: any = []
                helpGetFullPath(item, fullpath)
                selectParentIds.value = fullpath.map((o: any) => o.id)
            }
        }

        // 事件 - hover某一行
        const handleRowMuouseenter = (item: any, level: number, event: Event) => {
            // hover显示子集
            if (props.trigger === Trigger.HOVER) {
                // 判断是否已在选中列表中
                const index = selectParentIds.value.findIndex((o: any) => o.id === item.id)
                if (index < 0 || !selectParentIds.value.length) {
                    // 删除已有展开项
                    isFromRight.value ? itemList.splice(0, level) : itemList.splice(level + 1)
                    // 1. 展开子节点
                    if (Array.isArray(item.children) && item.children.length) {
                        isFromRight.value ? itemList.unshift(item.children) : itemList.push(item.children)
                        // 事件 - 展开子节点
                        emit('expandChange', item, event)
                        let fullpath: any = []
                        helpGetFullPath(item, fullpath)
                        // 获取当前选中项所有父级id列表
                        selectParentIds.value = fullpath.map((o: any) => o.id)
                    } else if (!selectParentIds.value.includes(item?.parent?.id)) {
                        if (selectId.value) {
                            selectParentIds.value = [selectId.value]
                        } else if (props.modelValue) {
                            selectParentIds.value = [props.modelValue]
                        }
                    }

                    // 单选、有选中项、默认选中
                    if (!props.multiple) {
                        if (selectId.value) {
                            selectParentIds.value.push(selectId.value)
                        } else if (props.modelValue) {
                            selectParentIds.value.push(props.modelValue)
                        }
                    }
                }
            }
        }

        // 事件 - 多选 - 点击确定
        const handleMultipleConfirm = () => {
            multipleSelected.value = _.cloneDeep(multipleSelectedHasConfirm.value)
            selectHeaderValue.value = multipleSelected.value
            emit(
                'update:modelValue',
                multipleSelected.value.map(val => val.id)
            )
            isNeedRefreshWatch.value = false
            // 触发多选选中事件
            emit('change', multipleSelected, event, multipleSelected.value)
            nextTick(() => {
                FormItemContext && FormItemContext?.validate('change').catch(() => {
                })
                blur()
            })
        }


        // 事件 - 多选框选中变更
        const handleCheckChange = (item: any, event: Event) => {
            if (item.disabled) return
            // 1. 非末级选中，更改所有子集的选中状态
            setTimeout(() => {
                if (Array.isArray(item.children) && item.children.length && !props.checkStrictly) {
                    helpSetChildrenChecked(item.children, item.checked)
                } else {
                    // 数据回显到input框中：1. 选中；2. 取消选中
                    helpSetTagsData(item)
                }
                // 2. 末级选中，更改父级选中状态
                !props.checkStrictly && item.parent && helpSetParentChecked(item.parent.children, item.parent)

                selectHeaderValue.value = multipleSelected.value
                if (!props.hasConfirm) {
                    emit(
                        'update:modelValue',
                        multipleSelected.value.map(val => val.id)
                    )
                    isNeedRefreshWatch.value = false
                    // 触发多选选中事件
                    emit('change', multipleSelected, event, multipleSelected.value)
                    nextTick(() => {
                        FormItemContext && FormItemContext?.validate('change').catch(() => {
                        })
                    })
                }
            })
        }

        // 事件 - 多选删除
        const handleCheckClose = (item: any, event: Event) => {
            // 阻止父级点击事件
            event.stopPropagation()
            const index = multipleSelected.value.findIndex((o: any) => o.id === item.id)
            multipleSelected.value.splice(index, 1)
            // 更改下拉框绑定数据的选中结果
            const option: any = optionFlatList.value.find((o: any) => o.id === item.id)
            if (option) {
                option.checked = 'uncheck'
                // 1. 取消所有子级的选中状态
                helpSetChildrenChecked(option.children, 'uncheck')
                // 2. 更新所有父级的选中状态
                option.parent && helpSetParentChecked(option.parent.children, option.parent)
            }
            isNeedRefreshWatch.value = false
            // 触发tag删除事件
            emit('removeTag', item, multipleSelected, event)
            nextTick(() => {
                FormItemContext && FormItemContext?.validate('change').catch(() => {
                })
            })
        }

        // 事件 - 清空选中项
        const handleClear = (isNeedValidate: Boolean) => {
            // 阻止冒泡
            // event?.stopPropagation()
            if (props.filterable && searchInputValue.value.length) {
                searchInputValue.value = ''
                searchResult.value = []
            } else {
                // 1. 多选
                if (props.multiple) {
                    multipleSelected.value = []
                    optionFlatList.value.forEach((o: any) => {
                        o.checked = 'uncheck'
                    })
                } else {
                    // 1. 单选
                    inputValue.value = ''
                    selectId.value = ''
                }
                // 清空当前选中样式
                selectParentIds.value = []
                // 清空当前选中样式
                selectParentIdsClone.value = []
            }

            isNeedRefreshWatch.value = false

            // 清空触发器组件绑定值
            selectHeaderValue.value = []

            // 清空v-model绑定值
            emit('update:modelValue', props.multiple ? [] : '')
            if (isNeedValidate) {
                // 触发清空事件
                emit('clear')
                nextTick(() => {
                    FormItemContext && FormItemContext?.validate('change').catch(() => {
                    })
                })
            }
        }

        // 事件 - 全选变更
        const handleCheckAllChange = (value: string) => {
            const hasUnCheck = optionFlatList.value.findIndex((o: any) => !o.disabled && o.checked === 'uncheck') >= 0

            let optionList = optionFlatList.value

            !props.checkStrictly && (optionList = optionList.filter((o:any) => !(o.children && o.children?.length)))

            // 1. 选中、取消选中、半选（有禁用子项：已选中、未选中）
            optionList.forEach((o: any) => {
                !o.disabled && (o.checked = hasUnCheck || checkedAllStatus.value === 'uncheck' ? 'checked' : 'uncheck')
                handleCheckChange(o,null)
            })
        }


        watch(selfOpen, () => {
            if (selfOpen.value) {
                if (props.hasConfirm && props.multiple) {
                    multipleSelectedHasConfirm.value = _.cloneDeep(multipleSelected.value)
                }

                // refTrigger.value.focus()
                nextTick(() => {
                    // 设置当前选中项滚动到看板中间
                    if (!props.multiple) {
                        selectParentIds.value?.reverse()?.forEach((idItem, idIndex) => {
                            const scrollDomItem = document.querySelectorAll('.m-cascader__list-box .m-scrollbar__box')[idIndex]
                            if (itemList.length > idIndex && scrollDomItem) {
                                const rIndex = itemList[idIndex].findIndex(item => item.id === idItem)
                                scrollDomItem.scrollTop = (40 * rIndex - 80)
                            }
                        })
                    }
                })

                emit('focus')
            } else {
                refTrigger.value.blur()
                //1. 清空搜索
                searchInputValue.value = ''
                searchResult.value = []
                //3.单选 - 重置选中样式
                if (!_.isEqual(selectParentIds.value, selectParentIdsClone.value) && !props.multiple) {
                    selectParentIds.value = _.cloneDeep(selectParentIdsClone.value)
                    const singleSelectId = selectId.value;
                    helpSetDataInit(itemList[0], true)
                    helpSetDefaultValue(singleSelectId ? singleSelectId : props.modelValue, true)
                }
                //4.多选有确认按钮，选中项重置
                if (props.hasConfirm && props.multiple) {
                    multipleSelectedHasConfirm.value = _.cloneDeep(multipleSelected.value)
                    // // 初始化数据
                    helpSetDataInit(props.options)
                    helpSetDefaultValue()
                }
                emit('blur')
            }
        })

        // 监听数据变化
        watch(
            () => props.options,
            newData => {
                helpSetDataInit(newData)
                // 设置默认选中项
                helpSetDefaultValue()
            },
            {deep: true, immediate: true}
        )

        // 监听当前选中项变化
        watch(
            () => props.modelValue,
            (newValue, oldValue) => {
                // 主动操作点击事件不执行更新
                if (!isNeedRefreshWatch.value) {
                    isNeedRefreshWatch.value = true
                    return
                }

                // // 初始化数据
                helpSetDataInit(props.options)
                // 设置默认选中项
                helpSetDefaultValue(props.modelValue, true)
            }, {
                deep: true
            }
        )

        // 事件 - 选择框获取焦点
        const focus = () => {
            selfOpen.value = true
        }
        // 事件 - 选择框失去焦点
        const blur = () => {
            selfOpen.value = false
        }
        // 事件 - 显示下拉面板
        const handleClickTrigger = (event: Event) => {
            if (props.disabled) {
                event.preventDefault()
                return
            }
            selfOpen.value = !selfOpen.value
            // 触发下拉框出现/隐藏事件
            emit('visibleChange', selfOpen.value, event)
            // nextTick(() => {
            // refTrigger.value.focus()
            // })
        }

        // 事件 - 搜索框的输入事件
        const handleSearchInput = (searchValue: string) => {
            let searchList = _.cloneDeep(
                optionFlatList.value.filter(o => o.name.includes(searchValue) && (!(o.children && o.children.length) || props.checkStrictly))
            )
            searchList = searchList.map(o => {
                const regName = new RegExp(searchValue, 'g')
                let fullPath = []
                o.name = o.name.replace(regName, `<span class="active">${searchValue}</span>`)
                helpGetFullPath(o, fullPath)
                fullPath = fullPath
                    .map(o => o.name)
                    .reverse()
                    .join(props.rangeSeparator)
                return {
                    id: o.id,
                    name: o.name,
                    fullPath,
                    checked: o.checked,
                    disabled: o.disabled
                }
            })
            searchResult.value = searchList
            searchInputValue.value = searchValue
        }

        // 事件 - 搜索 - 单选选中
        const handleSearchClick = (searchItem: any, event: Event) => {
            if (props.multiple) {
                searchItem.checked = searchItem.checked === 'uncheck' ? 'checked' : 'uncheck';
                handleSearchMultipleChange(searchItem, event)
                return;
            }
            const {id, disabled} = searchItem
            if (disabled) return
            // 1. 设置选中项
            selectId.value = id
            // 2. 清空搜索项
            searchInputValue.value = ''
            // 3.触发选中事件
            const item = optionFlatList.value.find(o => o.id === id)
            let itemListTop = itemList.slice(0, 1);
            handleClick(item, -1, event)
            // 4. 展开到选中项
            let resultList = []
            helpGetChildrenNodes(item, resultList)
            !isFromRight.value && resultList.reverse()
            isFromRight.value
                ? (itemList = resultList.concat(itemListTop))
                : (itemList = itemListTop.concat(resultList))
            itemList = reactive(itemList)
        }
        // 事件 - 搜索 - 多选选中
        const handleSearchMultipleChange = (searchItem: any, event: Event) => {
            const item = optionFlatList.value.find(o => o.id === searchItem.id)
            setTimeout(() => {
                item.checked = searchItem.checked
                handleCheckChange(item, event)
            }, 50)
        }

        /* 透传selectHeader属性*/
        const selectHeaderProps = computed(()=>{
            return {
                disabled: props.disabled,
                prefix: props.caption ? `${props.caption}：` : '',
                clearable: props.clearable,
                searchable: props.filterable,
                autoClearSearch: props.autoClearSearch,
                multiple: props.multiple,
                // multipleLimit: props.multipleLimit,
                mode: props.showSelectCount ? 'multiple' : 'tags',
                placeholder: props.placeholder,
                placeholderColor: props.placeholderStyle?.color,
                size: props.width,
                maxWidth: props.maxWidth,
                maxTagCount: props.maxTagCount,
                // maxTagTextLength: props.maxTagTextLength,
                maxTagWidth: props.maxTagWidth,
                noborder: props.simpleStyle,
                tipsTagHandleName: props.tipsTagHandleName,
                onSearch: handleSearchInput,
                onRemove: handleCheckClose,
                onClear: () => {
                    handleClear(true)
                },
                onClick: handleClickTrigger,
            }
        })

        const selectHeaderSlots = {
            prefix: slots.prefix,
            clearIcon: slots.clearIcon,
            suffixIcon: slots.suffixIcon
        }

        // 点击空白处隐藏下拉面板
        onClickOutside(
            target,
            event => {
                blur()
            },
            {ignore: [refPopup]}
        )

        const renderUI = () => {
            /* 触发器 */
            const cascaderTrigger = slots.trigger ? (
                <section
                    ref="trigger"
                    onClick={handleClickTrigger}>
                    {slots.trigger?.({list: selectHeaderValue.value})}
                </section>
            ) : (
                <MSelectHeader
                    ref="trigger"
                    v-model={selectHeaderValue.value}
                    v-slots={selectHeaderSlots}
                    {...selectHeaderProps.value}
                ></MSelectHeader>
            )

            const contentUI = (
                <div style="font-size:0;">
                    {/*搜索列表*/}
                    {props.filterable && searchInputValue.value.length ? (
                        <div
                            class={['m-cascader__search-box', !searchResult.value.length ? 'no-data-box' : '']}
                            style={{width: `${props.width}px`}}
                        >
                            {searchResult.value.length ? (
                                <MScrollbar
                                    class="search-list"
                                    max-height={216}>
                                    {searchResult.value.map(o => (
                                        <div
                                            class={["search-item", o.disabled ? 'disabled' : '']}
                                            onClick={(event: Event) => {
                                                handleSearchClick(o, event)
                                            }}
                                        >
                                            {props.multiple && (
                                                <MCheckbox
                                                    v-model={o.checked}
                                                    onClick={(event: Event) => {
                                                        handleSearchMultipleChange(o, event)
                                                    }}
                                                />
                                            )}
                                            <span
                                                class="search-item__name"
                                                v-ellipsis
                                                v-html={o.fullPath}></span>
                                        </div>
                                    ))}
                                </MScrollbar>
                            ) : (
                                <div class="no-data">暂无内容</div>
                            )}
                        </div>
                    ) : (
                        <div class="m-cascader__list-box">
                            {Array.isArray(props.options) && props.options.length ? itemList.map((o: any, level: number) => {
                                return (
                                    <MScrollbar
                                        height={216}
                                        class="m-cascader__list-box-scrollbar">
                                        <div
                                            class={['m-cascader__list', isFromRight.value ? 'fromright' : '']}
                                            style={{
                                                width: props.dropPanelSingleWidth ? `${props.dropPanelSingleWidth}px` : `${props.width === 'auto' ? 120 : props.width / 2}px`,
                                                minWidth: props.hasConfirm && props.multiple ? '240px' : 'auto'
                                            }}
                                        >
                                            {o.map((item: any) => {
                                                return (

                                                    <span
                                                        class={[
                                                            'm-cascader__list_item',
                                                            selectParentIds.value.includes(item.id) ? 'active' : '',
                                                            item.disabled ? 'disabled' : ''
                                                        ]}
                                                        onClick={event => {
                                                            handleClick(item, level, event)
                                                        }}
                                                        onMouseenter={(event: Event) => {
                                                            handleRowMuouseenter(item, level, event)
                                                        }}
                                                    >
													{(props.lastStage ? props.multiple && !(Array.isArray(item.children) && item.children.length) : props.multiple) && (
                                                        <MCheckbox
                                                            v-model={item.checked}
                                                            disabled={item.disabled}
                                                            onClick={(event: Event) => handleCheckChange(item, event)}
                                                        />
                                                    )}
                                                        <span style={props.multiple && {width: 'calc(100% - 20px)'}}>

                                                        <span
                                                            class="m-cascader__list_item-text"
                                                            v-ellipsis={{enterable: false}}
                                                        >
															{slots?.default ? slots?.default?.(item) : item.name}
														</span>
                                                        <span
                                                            class="m-cascader__list_item-label"
                                                            style={item.label?.style}>{item.label?.text}</span>
                                                            {/*有子集的显示右侧的展开箭头*/}
                                                            {props.loadData ? (item.loading ?
                                                                    <IconMeriComponentButtonGrey class="loading-icon"/> :
                                                                    !item.isLeaf &&
                                                                    <IconMeriComponentChevronRight color={selectParentIds.value.includes(item.id) ? '#246fe5' : '#8B949E'}/>) :
                                                                Array.isArray(item.children) && !!item.children.length && (
                                                                    <IconMeriComponentChevronRight color={selectParentIds.value.includes(item.id) ? '#246fe5' : '#8B949E'}/>
                                                                )}
													</span>
												</span>

                                                )
                                            })}
                                        </div>
                                    </MScrollbar>
                                )
                            }) : (<div
                                class="m-cascader__list-box_nodata"
                                style={{width: `${props.width === 'auto' ? 240 : props.width}px`}}>{props.loading ? (
                                <div
                                    v-loading={props.loading}
                                    element-loading-lottiename="circle"></div>) : '暂无内容'}</div>)
                            }
                        </div>
                    )}
                    {(props.hasConfirm || props.hasCheckAll) && props.multiple && (
                        <div class="m-cascader__confirm-footer">
                            {(props.hasCheckAll &&
                                <m-checkbox
                                    modelValue={checkedAllStatus.value}
                                    onChange={handleCheckAllChange}
                                >全选</m-checkbox>
                            )}
                            {(props.hasConfirm && (<div class="m-cascader__confirm-footer_btn">
                                <m-button
                                    size="small"
                                    onClick={blur}>取消
                                </m-button>
                                <m-button
                                    type="primary"
                                    size="small"
                                    onClick={handleMultipleConfirm}>确定
                                </m-button>
                            </div>))}
                        </div>)}
                </div>
            )
            // 滚动条区域
            const popup = () => (
                <div
                    ref="popup"
                    class="m-select-menu"
                >
                    {slots.panelHeader?.()}
                    {
                        contentUI
                    }
                </div>
            )

            const defaultDom = () => (
                <div
                    ref="target"
                    class={['m-cascader']}
                    {...attrs}
                >
                    {cascaderTrigger}
                </div>
            )

            return (
                <Popover
                    {...Object.assign({popoverClass: props.popoverClass,appendTo:props.teleportTo}, props.popoverAttrs)}
                    transition="m-datepicker-zoom"
                    trigger="manually"
                    isOpen={selfOpen.value}
                    showArrow={false}
                    placement={props.placement}
                    class="m-select-window"
                >
                    {{
                        default: () => defaultDom(),
                        content: () => popup()
                    }}
                </Popover>
            )
        }

        return {
            renderUI,
            itemList,
            selectParentIds,
            multipleSelected,
            selfOpen,
            focus,
            isHoverInput,
            optionFlatList,
            blur
        }
    },
    render() {
        return this.renderUI()
    }
})
export default Cascader
