/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-10-19 14:40:20
 * @Description: 头像组件
 */
import { defineComponent, h, PropType, StyleValue } from 'vue';
import { Disabled } from '../../utils/types';
import { State } from './RadioProps';

const CheckboxProps = {
    // 禁用
    disabled: {
        type: Boolean as PropType<Disabled>,
        default: false
    },
    modelValue: {
        type: String as PropType<State>,
        default: State.uncheck
    },
    size: {
        type: Number as PropType<number>,
        default: 16
    }
} as const;

const Radio = defineComponent({
    name: "Radio",
    props: CheckboxProps,
    emits: ['click', "input", "change", 'update:modelValue'],
    setup(props, { slots, attrs, emit }) {

        return () => {

            const style: StyleValue & any = {
                "--size": `${props.size}px`,
            }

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


            // 获取最上级的Class
            const classNames = ['m-radio'];
            classNames.push('font-gray')

            // 添加边框
            const CheckboxProps = {
                ...attrs,
                onClick,
                style: style,
                class: classNames,
            };

            if (props.disabled) CheckboxProps['disabled'] = true;

            // 添加checkbox 的状态和类型
            const checkboxClass = ['radio', props.modelValue, 'border-gray', 'bg-gray'];

            return (
                <div {...CheckboxProps}>
                    <span class={checkboxClass}>
                        <span class="icon bg-blue"></span>
                    </span>
                    {slots.default?.()}
                </div>
            )
        }
    }
})
export default Radio;