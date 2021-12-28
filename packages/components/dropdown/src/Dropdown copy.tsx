import { defineComponent, h, ref, PropType, computed, HTMLAttributes, toRefs } from 'vue';
import { Disabled, Flow, Item, Size } from '../../utils/types';
import { DropdownType } from "./DropdownProps"
import Popup from '../../popup/src/Popup';
import { EventType } from '../../popup/src/PopupProps';
import { compose } from '../../utils';
import dropdownProps from "./DropdownProps";
import { templateRef, useElementBounding } from '@vueuse/core'

const Dropdown = defineComponent({
    name: "Dropdown",
    props: dropdownProps,
    emits: ["click", "update:open", "itemClick"],
    setup(props, { slots, attrs, emit }) {

        const target = ref();

        const { width, height, x, y } = useElementBounding(props.target);

        // 获取外界是否传入open
        const hasOpenProp = props.open !== undefined;
        // 当前组件私有的状态
        const _open = ref(false);
        // 获取当前的弹窗显示状态
        const open = computed(() => hasOpenProp ? props.open : _open.value);

        // 改变Open状态
        const updateOpen = (show: boolean) => {
            hasOpenProp ? emit("update:open", show) : _open.value = show;
        }

        // 显示弹窗
        const show = () => updateOpen(true);
        // 隐藏弹窗
        const hide = () => {
            updateOpen(false);
        }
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
            emit("itemClick", item);
        })

        return () => {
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
            }

            // 组件上的属性
            const componentAttrs: HTMLAttributes = {
                ...attrs,
                class: classNames,
            };
            // 获取传入弹窗的属性
            const { width, height, flow, eventType } = props;
            const popupAttrs = { width, height, flow, eventType, open: open.value, "onUpdate:open": updateOpen } as HTMLAttributes;
            // Icon上的属性
            const iconAttrs = {
                class: open.value ? "font icon-IconTreeOpen rotate" : "font icon-IconTreeOpen"
            } as HTMLAttributes;

            // 触发弹窗的DOM
            const actionPopupDom = props.splitButton ? iconAttrs : componentAttrs;
            if (props.eventType === EventType.hover) {
                actionPopupDom.onMouseenter = () => show();
                actionPopupDom.onMouseleave = () => hide();
            } else if (props.eventType === EventType.click) {
                actionPopupDom.onClick = () => showOrHide();
            }

            // 触发点击得事件的DOM
            const textAttrs: HTMLAttributes = {}
            const actionClickDom = props.splitButton ? textAttrs : componentAttrs;
            actionClickDom.onClick = click


            console.log({ width, height, x, y });

            return (
                <div {...componentAttrs} ref={target}>
                    <span class="text">
                        {slots.default?.()}
                    </span>
                    {
                        props.splitButton ? <span class="line"></span> : ""
                    }
                    <span class="icon">
                        <span {...iconAttrs}>
                            <Popup {...popupAttrs} target={target}>
                                <div class="m-dropdown panel">
                                    {
                                        slots.content ?
                                            slots.content?.() :
                                            props.items.map(item => (<div class="item" title={item.name} onClick={clickItem.bind(this, item)}>
                                                {item.name}
                                            </div>))
                                    }
                                </div>
                            </Popup>
                        </span>
                    </span>
                </div>
            )
        }
    }
})
export default Dropdown;