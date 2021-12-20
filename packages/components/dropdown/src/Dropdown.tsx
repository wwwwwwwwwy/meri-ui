import { defineComponent, h, ref, PropType, computed } from 'vue';
import { Disabled, Flow, Size } from '../../utils/types';
import { DropdownType } from "./DropdownProps"
import Popup from '../../popup/src/Popup';
import { EventType } from '../../popup/src/PopupProps';

const dropdownProps = {
    witdh: {
        type: Number as PropType<number>,
        default: 200
    },
    height: {
        type: Number as PropType<number>,
        default: 100
    },
    flow: {
        type: String as PropType<Flow>,
        default: Flow.bottomLeft
    },
    eventType: {
        type: String as PropType<EventType>,
        default: EventType.click

    },
    open: {
        type: Boolean as PropType<boolean>,
    },
    // 类型
    type: {
        type: String as PropType<DropdownType>,
        default: DropdownType.default
    },
    // 尺寸
    size: {
        type: String as PropType<Size>,
        default: Size.medium
    },
    // 禁用
    disabled: {
        type: Boolean as PropType<Disabled>,
        default: false
    },
} as const;

const Dropdown = defineComponent({
    name: "Dropdown",
    props: dropdownProps,
    emits: ["click", "update:open"],
    setup(props, { slots, attrs, emit }) {

        const onClick = (event: Event) => {
            if (props.disabled) {
                event.preventDefault();
                return;
            }
            emit('click', event);
        };

        // 当前组件私有的状态
        const _open = ref(false);
        // 获取当前的弹窗显示状态
        const getOpen = computed(() => props.open === void 0 ? _open.value : props.open);
        // 改变Open 状态

        const openChange = () => {
            if (props.open === void 0) {
                _open.value = !_open.value;
            } else {
                emit("update:open", !props.open)
            }
        }

        return () => {
            const disabled = props.disabled;
            // 获取按钮是Icon 合适对应得Button
            const classNames = ['m-dropdown'];
            // 添加大小
            classNames.push(props.size);
            // 添加不同的样式类型
            if (props.type === DropdownType.default) {
                classNames.push("bg-white")
                classNames.push("font-gray")
                classNames.push("border-gray")
            } else if (props.type === DropdownType.primary) {
                classNames.push("bg-blue")
                classNames.push("font-white")
            }

            const DomProps = {
                ...attrs,
                disabled,
                onClick,
                class: classNames,
            };

            // 获取传入弹窗的属性
            const { witdh, height, flow, eventType, open } = props;

            const popupProps = { witdh, height, flow, eventType, open };

            return (
                <div {...DomProps}>
                    <span class="text">
                        {slots.default?.()}
                    </span>
                    <span class="line"></span>
                    <span class="icon" onClick={openChange}>
                        <span class={getOpen ? "font icon-IconTreeOpen rotate" : "font icon-IconTreeOpen"}>
                            {
                                // v-model={[open.value, "open", ["modifier"]]}
                                getOpen ? <Popup {...props} {...{
                                    "onUpdate:open": openChange
                                }}>
                                    <div class="m-dropdown panel">
                                        <div class="item">
                                            11112223333444455556666
                                        </div>
                                        <div class="item">
                                            2222
                                        </div>
                                        <div class="item">
                                            3333
                                        </div>
                                    </div>
                                </Popup> : ""
                            }
                        </span>
                    </span>
                </div>
            )
        }
    }
})
export default Dropdown;