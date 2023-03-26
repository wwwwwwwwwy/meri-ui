/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: 高铭 gaoming@ccl-bj.com
 * @LastEditTime: 2022-09-11 16:06:10
 * @Description: 头像组件
 */
import { defineComponent, h, ref, PropType, StyleValue, inject, nextTick } from 'vue';
import { Disabled } from '../../utils/types';
import { State } from './CheckboxProps';
import { IconMeriActionDone, IconMeriActionMinus } from 'meri-icon'
import { FormItemContextKey } from '../../utils/injectionKey';
const CheckboxProps = {
    // 禁用
    disabled: {
        type: Boolean as PropType<Disabled>
    },
    modelValue: {
        type: String as PropType<State>,
        default: State.uncheck
    },
    size: {
        type: Number as PropType<number>,
        default: 14,
    }
} as const;

const Checkbox = defineComponent({
    name: "Checkbox",
    props: CheckboxProps,
    emits: ['click', "input", "change", 'update:modelValue'],
    setup(props, { slots, attrs, emit }) {
        const FormItemContext = inject(FormItemContextKey);
        return () => {
            const onClick = (event: Event) => {
                if (props.disabled) {
                    event.preventDefault();
                    return;
                }

                event.stopPropagation();
                emit('click', props.modelValue === State.checked ? State.uncheck : State.checked, event);
                emit('change', props.modelValue === State.checked ? State.uncheck : State.checked, event);
                emit('update:modelValue', props.modelValue === State.checked ? State.uncheck : State.checked);
                nextTick(() => {
                    FormItemContext && FormItemContext?.validate('change').catch(() => { })
                })
            };

            // 获取最上级的Class
            const classNames = ['m-checkbox'];
            classNames.push('text')

            const style: StyleValue & any = {
                "--size": `${props.size}px`,
            }

            // 添加边框
            const CheckboxProps = {
                ...attrs,
                onClick,
                class: classNames,
                style
            };

            if (props.disabled) classNames.push('disabled');

            // 添加checkbox 的状态和类型
            const checkboxClass = ['checkbox', props.modelValue];

            let icon = null;
            let size = props.size - 6;
            if (props.modelValue === State.uncheck) {
                checkboxClass.push('border-gray')
                checkboxClass.push('bg-white')
            } else if (props.modelValue === State.checked) {
                icon = <IconMeriActionDone size={size}></IconMeriActionDone>
                checkboxClass.push('bg-blue')
            } else if (props.modelValue === State.notNull) {
                icon = <IconMeriActionMinus size={size}></IconMeriActionMinus>
                checkboxClass.push('bg-blue')
            }

            return (
                <div {...CheckboxProps}>
                    <span class={checkboxClass}>
                        {icon}
                    </span>
                    {slots.default?.()}
                </div>
            )
        }
    }
})
export default Checkbox;