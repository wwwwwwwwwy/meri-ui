/*
 * @Description: 开关组件
 */
import {defineComponent, h, PropType} from 'vue';
import {SwitchState, SwitchSize} from "./SwitchProps";

const SwitchProps = {
    // 是否是禁用状态
    disabled: Boolean,
    // 是否处于加载中
    loading: {
        type: Boolean,
        default: false,
    },
    // 当前绑定v-model的值
    modelValue: {
        type: String as PropType<SwitchState>,
        default: SwitchState.uncheck,
    },
    // 大小
    size: {
        type: String as PropType<SwitchSize>,
        default: SwitchSize.default
    },
    beforeChange: Function as PropType<() => Promise<boolean> | boolean>,
}

const Switch = defineComponent({
    name: "Switch",
    props: SwitchProps,
    emits: ['update:modelValue', 'change'],
    setup(props, {slots, attrs, emit}) {
        return () => {


            // 事件 - 切换
            const handleChange = (event: Event) => {
                if (props.disabled) return;
                const {uncheck, checked} = SwitchState;
                emit('update:modelValue', props.modelValue === uncheck ? checked : uncheck);
                emit('change', props.modelValue, event);
            }

            return (
                <div
                    class={[
                        'm-switch',
                        props.size === SwitchSize.small ? 'm-switch-small' : '',
                        props.disabled ? 'is-disabled' : '',
                        props.modelValue === SwitchState.checked ? 'is-checked' : '',
                    ]}
                    onClick={handleChange}
                >
                    <div class="m-switch__content">
                        <div class="m-switch__content_circle">
                            {props.loading ? (<span>...</span>) : ''}
                        </div>
                    </div>
                </div>
            )
        }
    }
})
export default Switch;