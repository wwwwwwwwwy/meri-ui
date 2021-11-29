/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-10-19 14:40:20
 * @Description: 头像组件
 */
import { defineComponent, h, ref, PropType } from 'vue';
import { Disabled } from '../../utils/types';
import { State } from './CheckboxProps';

const CheckboxProps = {
    // 禁用
    disabled: {
        type: Boolean as PropType<Disabled>,
        default: false
    },
    modelValue: {
        type: String as PropType<State>,
        default: State.uncheck
    }
} as const;

const Checkbox = defineComponent({
    name: "Checkbox",
    props: CheckboxProps,
    emits: ['click', "input", "change", 'update:modelValue'],
    setup(props, { slots, attrs, emit }) {

        return () => { 
            const onClick = (event: Event) => {
                if (props.disabled) {
                    event.preventDefault();
                    return;
                }
                emit('click', props.modelValue === State.checked ? State.uncheck : State.checked, event);
                emit('input', props.modelValue === State.checked ? State.uncheck : State.checked, event);
                emit('change', props.modelValue === State.checked ? State.uncheck : State.checked, event);
                emit('update:modelValue', props.modelValue === State.checked ? State.uncheck : State.checked);
            };

            const disabled = props.disabled;

            // 获取最上级的Class
            const classNames = ['m-checkbox'];
            props.disabled && classNames.push('disabled')

            // 添加边框
            const CheckboxProps = {
                ...attrs,
                disabled,
                onClick,
                class: classNames,
            };

            // 添加checkbox 的状态和类型
            const checkboxClass = ['checkbox', props.modelValue];

            return (
                <div {...CheckboxProps}>
                    <span class={checkboxClass}>

                    </span>
                    {slots.default?.()}
                </div>
            )
        }
    }
})
export default Checkbox;