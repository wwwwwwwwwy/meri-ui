import { defineComponent, h, ref, PropType, computed } from 'vue';
import { Disabled, Flow, Size } from '../../utils/types';
import { DropdownType } from "./DropdownProps"
import Popup from '../../popup/src/Popup';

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
    emits: ["click"],
    setup(props, { slots, attrs, emit }) {

        const onClick = (event: Event) => {
            if (props.disabled) {
                event.preventDefault();
                return;
            }
            emit('click', event);
        };

        const open = ref(false);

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

            return (
                <div {...DomProps}>
                    <span class="text">
                        {slots.default?.()}
                    </span>
                    <span class="line"></span>
                    <span class="icon" onClick={() => open.value = !open.value}>
                        <span class={open.value ? "font icon-IconTreeOpen rotate" : "font icon-IconTreeOpen"}>
                            {
                                open.value ? <Popup {...props} open={open.value}>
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