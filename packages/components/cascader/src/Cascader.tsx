/*
 * @Description: 级联选择器
 */
import {defineComponent, h, PropType, ref, reactive, Teleport, Transition, computed, watch, nextTick} from 'vue';
import CascaderProps from './CascaderProps';
import {usePopupStyle} from '../../select/src/usePopupStyle';
import {templateRef, onClickOutside, useTemplateRefsList, useVirtualList, useDebounceFn} from '@vueuse/core'
import {
    IconMeriComponentArrowDown,
    IconMeriComponentArrowRight,
    IconMeriComponentClose,
    IconMeriComponentCancel
} from 'meri-icon';
import "meri-icon/lib/style.css";
import MCheckbox from "../../checkbox";
import multiple from "../../guide/test/multiple.vue";

const Cascader = defineComponent({
    name: "Cascader",
    props: CascaderProps,
    emits: [],
    components: {
        IconMeriComponentArrowDown,
        IconMeriComponentArrowRight,
        IconMeriComponentCancel,
        MCheckbox,
    },
    setup(props, {slots, attrs, emit}) {
        // 绑定数据的平铺结构
        let optionFlatList = ref([]);
        // 帮助方法 - 处理数据
        const helpGetTreeData = (treeData: Array, parent: any) => {
            treeData.forEach((item: any) => {
                // 父级节点
                item.parent = parent;
                // 多选是否选中
                props.multiple && (item.checked = 'uncheck');
                // 获取平铺结构数据
                optionFlatList.value.push(item);
                if (Array.isArray(item.children)) {
                    helpGetTreeData(item.children, item);
                }
            })
        }
        helpGetTreeData(props.options, null);

        // 选中的数据
        let inputValue = ref('');
        // 当前选中的数据Id
        let selectId = ref('');
        // 获取当前选中节点的所有父节点id：用于显示选中态
        let selectParentIds = ref([]);
        // 初始化数据
        let itemList = reactive([props.options]);
        // 多选选中项
        let multipleSelected = ref([]);
        // 是否Hover选中的input框
        let isHoverInput = ref(false);

        // 计算属性
        // 提示信息
        let placeholderText = computed(() => {
            return !(multipleSelected.value.length || inputValue.value.length) ? props.placeholder : '';
        })
        // 是否显示clear按钮
        let isShowClearIcon = computed(() => {
            // 有选中、hover选中框
            const isHasSelect = props.multiple ? !!multipleSelected.value.length : !!inputValue.value.length;
            return isHasSelect && isHoverInput.value;
        })

        // 帮助方法 - 拼接父级路径
        const helpGetFullPath = (data: any, result: Array) => {
            result.push({id: data.id, name: data.name});
            if (data.parent) {
                helpGetFullPath(data.parent, result);
            }
        }

        // 帮助方法 - 多选tags删除、新增
        const helpSetTagsData = (item: any) => {
            const index = multipleSelected.value.findIndex(o => o.id === item.id);
            if (item.checked === 'checked') {
                index < 0 && (multipleSelected.value.push({id: item.id, name: item.name}));
            } else {
                multipleSelected.value.splice(index, 1);
            }
        }

        // 帮助方法 - 更改所有子级的选中状态
        const helpSetChildrenChecked = (treeData: any, value: any) => {
            if (Array.isArray(treeData) && treeData.length) {
                treeData.forEach(o => {
                    o.checked = value;
                    helpSetTagsData(o);
                    if (Array.isArray(o.children)) {
                        helpSetChildrenChecked(o.children, value);
                    }
                })
            }
        }

        // 帮助方法 - 更改所有父级的选中状态
        const helpSetParentChecked = (treeData: any, parent: any) => {
            // 取消选中(子集全部取消选中)、半选（子集有选中但未全选）、选中（子集全部选中）
            if (Array.isArray(treeData) && treeData.length) {
                if (treeData.every(child => child.checked === 'uncheck')) {
                    parent.checked = 'uncheck';
                } else if (treeData.every(child => child.checked === 'checked')) {
                    parent.checked = 'checked';
                } else {
                    parent.checked = 'notNull';
                }
                parent.parent && (helpSetParentChecked(parent.parent.children, parent.parent));
            }
        }

        // 事件 - 点击显示子级
        const handleClick = (item: any, level: Number) => {
            if (Array.isArray(itemList)) {
                let fullpath = [];
                helpGetFullPath(item, fullpath);
                // 1. 展开子节点
                if (Array.isArray(item.children) && item.children.length) {
                    itemList.splice(level + 1)
                    itemList.push(item.children)
                } else {
                    //2. 叶子节点，带着父级路径回显到input框中
                    !props.multiple && (inputValue.value = fullpath.map(o => o.name).reverse().join(' / '));
                    selectId.value = item.id;
                }
                // 获取当前选中项所有父级id列表
                selectParentIds.value = fullpath.map(o => o.id);
                console.log("点击事件：", item.id, selectParentIds.value);
            }
        }

        // 事件 - 多选框选中变更
        const handleCheckChange = (item: any) => {
            // 1. 非末级选中，更改所有子集的选中状态
            setTimeout(() => {
                console.log("触发change事件：", item);
                if (Array.isArray(item.children) && item.children.length) {
                    helpSetChildrenChecked(item.children, item.checked);
                } else {
                    // 2. 末级选中，更改父级选中状态
                    item.parent && (helpSetParentChecked(item.parent.children, item.parent));
                    // 数据回显到input框中：1. 选中；2. 取消选中
                    helpSetTagsData(item);
                }
            })
        }

        // 事件 - 多选删除
        const handleCheckClose = (item: any) => {
            console.log("执行删除：", item);
            const index = multipleSelected.value.findIndex(o => o.id === item.id);
            multipleSelected.value.splice(index, 1);
            // 更改下拉框绑定数据的选中结果
            const option = optionFlatList.value.find(o => o.id === item.id);
            if (option) {
                option.checked = 'uncheck';
                // 1. 取消所有子级的选中状态
                helpSetChildrenChecked(option.children, 'uncheck');
                // 2. 更新所有父级的选中状态
                option.parent && (helpSetParentChecked(option.parent.children, option.parent));
            }
        }

        // 事件 - 清空选中项
        const handleClear = () => {
            // 1. 多选
            if (props.multiple) {
                multipleSelected.value = [];
                optionFlatList.value.forEach(o => {
                    o.checked = 'uncheck';
                })
            } else {
                // 1. 单选
                selectParentIds.value = [];
                inputValue.value = '';
            }
        }

        // 事件 - input框鼠标移入事件
        const handleInputMuouseenter = () => {
            isHoverInput.value = true;
        }

        // 事件 - input框鼠标移出事件
        const handleInputMouseleave = () => {
            isHoverInput.value = false;
        }

        // 当前组件
        const target = templateRef<HTMLElement>('target', null);
        const refTrigger = templateRef<HTMLElement>('trigger', null)
        // 当前显示的弹窗
        const refPopup = templateRef<HTMLElement>('popup', null)

        const getScrollSizeProp = computed(() => {
            return props.maxScrollHeight ? {maxHeight: `${props.maxScrollHeight}px`} : {}
        })

        // 私有的展开收齐状态
        const selfOpen = ref(false)

        watch(selfOpen, () => {
            if (selfOpen.value) {
                refTrigger.value.focus()
                emit('focus')
            } else {
                refTrigger.value.blur()
                emit('blur')
            }
        })

        const focus = () => {
            selfOpen.value = true
        }

        const blur = () => {
            selfOpen.value = false
        }

        const handleClickTrigger = (event: Event) => {
            if (props.disabled) {
                event.preventDefault()
                return
            }
            refTrigger.value.focus()
            selfOpen.value = !selfOpen.value
        }

        onClickOutside(
            target,
            event => {
                blur()
            },
            {ignore: [refPopup]}
        )

        const {windowStyle} = usePopupStyle(target, {topOffset: 10, align: props.placement, level: 'Left'})

        const renderUI = () => {
            const inputUI = (<div
                ref="trigger"
                class='m-cascader__result'
                style={{width: `${props.width}px`}}
            >
                <div
                    class='m-cascader__result_input'
                    onclick={handleClickTrigger}
                    onmouseenter={handleInputMuouseenter}
                    onmouseleave={handleInputMouseleave}
                >
                    <span class='m-cascader__result_caption'>标签：</span>
                    <input
                        type="text"
                        placeholder={placeholderText.value}
                        value={inputValue.value}
                        // readonly
                    />
                    {isShowClearIcon.value ? <IconMeriComponentCancel
                        class="cancel-icon"
                        onclick={handleClear}
                    /> : <IconMeriComponentArrowDown
                        color="#C4C9CF"
                        class="arrow-icon"
                    />}
                </div>
                {/*多选选中的tags*/}
                <div class='m-cascader__result_tags'>
                    {multipleSelected.value.map((o, index) => {
                        return (index < props.maxTagCount && (<span class="label">
                                {o.name}
                            <IconMeriComponentClose
                                onclick={() => {
                                    handleCheckClose(o)
                                }}
                            />
                            </span>))
                    })}
                    {multipleSelected.value.length > props.maxTagCount && (
                        <span class="label">+{multipleSelected.value.length - props.maxTagCount}</span>)}
                </div>
            </div>)
            const contentUI = (
                <div>
                    <div class='m-cascader__list-box'>
                        {
                            itemList.map((o, level) => {
                                return (<div
                                    class='m-cascader__list'
                                    style={{width: `${props.width / 2}px`}}
                                >
                                    {
                                        o.map(item => {
                                            return (
                                                <span
                                                    class={['m-cascader__list_item', selectParentIds.value.includes(item.id) && 'active']}
                                                    onclick={() => {
                                                        handleClick(item, level)
                                                    }}
                                                >
                                                    <MCheckbox
                                                        v-model={item.checked}
                                                        onclick={() => handleCheckChange(item)}
                                                    />
                                                    <span>
                                                        <span class='m-cascader__list_item-text'>{item.name}</span>
                                                        {/*有子集的显示右侧的展开箭头*/}
                                                        {Array.isArray(item.children) && item.children.length &&
                                                        <IconMeriComponentArrowRight color="#8B949E"/>}
                                                    </span>
                                                </span>
                                            )
                                        })
                                    }
                                </div>)
                            })
                        }
                    </div>

                </div>
            )
            // 滚动条区域
            const popup = (
                <div
                    ref="popup"
                    class="m-select-menu"
                    placement={windowStyle.placement}
                    size={props.size}
                    virtual={props.virtual}
                >
                    {slots.panelHeader?.()}
                    {slots.default ? (
                        <section
                            ref="content"
                            class="m-select-menu-content"
                            style={getScrollSizeProp.value}
                        >
                            {slots.default?.()}
                        </section>
                    ) : (
                        contentUI
                    )}
                    {/*{getIsEmpty.value ? slots.empty?.() || <div class="m-select-menu-empty">暂无内容</div> : null}*/}
                    {/*{slots.panelFooter?.() || footer}*/}
                </div>
            )

            // window
            const window = (
                <Teleport to="body">
                    <Transition name="m-select-zoom">
                        {selfOpen.value ? (
                            <div
                                class="m-select-window"
                                style={{...windowStyle}}
                                v-show={selfOpen.value}
                            >
                                {popup}
                            </div>
                        ) : null}
                    </Transition>
                </Teleport>
            )
            return (
                <div
                    ref="target"
                    class="m-cascader"
                >
                    {inputUI}
                    {window}
                </div>
            )
        }

        return {renderUI, itemList, selectParentIds, multipleSelected, selfOpen, focus, placeholderText, isHoverInput}
    },
    render() {
        return this.renderUI();
    }
})
export default Cascader;