import { defineComponent, h, ref, PropType, computed, HTMLAttributes, toRefs, watch, CSSProperties } from 'vue';
import { Disabled, Flow, Item, Size } from '../../utils/types';
import { DropdownType } from "./DropdownProps"
import Popup from '../../popup/src/Popup';
import { EventType } from '../../popup/src/PopupProps';
import dropdownProps from "./DropdownProps";
import { onClickOutside, templateRef, useElementBounding, useEventListener, useMouseInElement } from '@vueuse/core'
import _ from "lodash"

const Dropdown = defineComponent({
    name: "Dropdown",
    props: dropdownProps,
    emits: ["click", "update:open", "itemClick"],
    setup(props, { slots, attrs, emit, expose }) {

        // 当前组件
        const self = templateRef<HTMLElement | null>('component', null)
        // 弹窗组件
        const popup = templateRef<HTMLElement | null>('popup', null)
        // 图标组件
        const icon = templateRef<HTMLElement | null>('icon', null)
        // 触发动画的DOM
        const actionSelf = props.splitButton ? icon : self;
        // 获取当前鼠标是否在组件中
        const { isOutside: selfOutside } = useMouseInElement(actionSelf);
        const { isOutside: popupOutside } = useMouseInElement(popup);
        // 当前鼠标在组件外
        const isOutComponent = computed(() => {
            if (open.value) return selfOutside.value && popupOutside.value;
            return selfOutside.value;
        });

        // 获取外界是否传入open
        const hasOpenProp = props.open !== undefined;
        // 当前组件私有的状态
        const _open = ref(false);
        // 获取当前的弹窗显示状态
        const open = computed(() => hasOpenProp ? props.open : _open.value);

        const ClickOutside = () => {
            // 判断鼠标位置是否在组件内部
            if (isOutComponent.value) hide();
        }
        // 改变Open状态
        const updateOpen = (show: boolean) => {
            if (props.disabled) return;
            hasOpenProp ? emit("update:open", show) : _open.value = show;
        }
        // 显示弹窗
        const show = () => updateOpen(true);
        // 隐藏弹窗
        const hide = () => updateOpen(false)
        // 弹窗显隐
        const showOrHide = () => {
            open.value ? hide() : show();
        }

        // 按钮的点击事件
        const click = (event: Event) => {
            if (props.disabled) {
                event.preventDefault();
                return;
            }
            emit('click', event);
        };

        // 下拉对象点击事件
        const clickItem = ((item: Item, e: MouseEvent) => {
            e.stopPropagation();
            hide();
            emit("itemClick", item);
        })


        if (props.eventType === EventType.hover) {
            // 监听鼠标的位置控制显隐
            // 防止hover 过程中短暂的抖动
            watch(isOutComponent, _.debounce((val) => {
                // 鼠标在组件外部时隐藏/显示
                val ? hide() : show();
            }, 100))

        } else if (props.eventType === EventType.click) {
            // 点击显示或隐藏
            useEventListener(actionSelf, "click", showOrHide);
            // 弹窗外的点击事件
            onClickOutside(actionSelf, ClickOutside);
            onClickOutside(popup, ClickOutside);
        }

        return () => {
            // 组件的属性
            // 获取按钮是Icon 合适对应得Button
            const classNames = ['m-dropdown'];
            // 添加大小
            classNames.push(props.size);
            if (props.disabled) classNames.push("disabled");
            // 添加不同的样式类型
            if (props.type === DropdownType.default) {
                classNames.push("bg-white")
                classNames.push("font-gray")
                classNames.push("border-gray")
            } else if (props.type === DropdownType.primary) {
                classNames.push("bg-blue")
                classNames.push("font-white")
            } else if (props.type === DropdownType.link) {
                classNames.push("font-blue")
            } else if (props.type === DropdownType.text) {
                classNames.push("font-gray")
            }

            // 获取当前触发的元素
            const target = useElementBounding(self);

            const componentAttrs: HTMLAttributes = {
                ...attrs,
                class: classNames,
            };

            // 弹窗的属性
            const { width, height, flow } = props;
            const popupAttrs = { width, height, flow, target } as HTMLAttributes;
            // 弹窗部分
            const padding: CSSProperties = {};
            const space = "4px";
            if (props.flow === Flow.bottomLeft || props.flow === Flow.bottomRight) {
                padding.paddingTop = space;
            }
            if (props.flow === Flow.topLeft || props.flow === Flow.topRight) {
                padding.paddingBottom = space;
            }
            if (props.flow === Flow.leftBottom || props.flow === Flow.leftTop) {
                padding.paddingRight = space;
            }
            if (props.flow === Flow.rightBottom || props.flow === Flow.rightTop) {
                padding.paddingLeft = space;
            }
            const pop = (open.value) ? <Popup {...popupAttrs} target={target}>
                <div style={padding} ref="popup">
                    <div class="m-dropdown panel">

                        {
                            slots.content ?
                                slots.content?.() :
                                props.items.map(item => (<div class="item" title={item.name} onClick={clickItem.bind(this, item)}>
                                    {item.name}
                                </div>))
                        }
                    </div>
                </div>
            </Popup> : "";

            // 分割线部分
            const lineClass = ["line"];
            if (props.type === DropdownType.default) {
                lineClass.push("gray")
            } else {
                lineClass.push("white")
            }
            const line = props.splitButton ? <span class={lineClass}></span> : "";

            // 文字部分
            const text = <span class="text" onClick={click}>
                {slots.default?.()}
            </span>


            // Icon的属性
            const iconClass = ["font", "icon-IconTreeOpen"];
            if (props.splitButton) {
                // 根据组件类型渲染不同的颜色
                if (props.type === DropdownType.default) {
                    iconClass.push("gray")
                } else if (props.type === DropdownType.primary) {
                    iconClass.push("white")
                } else if (props.type === DropdownType.text) {
                    iconClass.push("gray")
                }
            }

            if (open.value) {
                iconClass.push("rotate")
            }
            const iconAttrs = {
                // class: open.value ? "font icon-IconTreeOpen rotate" : "font icon-IconTreeOpen",
                class: iconClass
            } as HTMLAttributes;
            const icon = <span class="icon" ref="icon">
                <span {...iconAttrs}></span>
            </span>

            return (
                <div {...componentAttrs} ref="component">
                    {
                        text
                    }
                    {
                        line
                    }
                    {
                        icon
                    }
                    {
                        pop
                    }
                </div>
            )
        }
    }
})
export default Dropdown;