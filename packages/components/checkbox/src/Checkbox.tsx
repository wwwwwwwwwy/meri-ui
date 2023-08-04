/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: chenpeng chenpeng@persagy.com
 * @LastEditTime: 2023-08-04 11:23:15
 * @Description: 头像组件
 */
import { defineComponent, h, ref, PropType, StyleValue, inject, nextTick, computed, Ref } from 'vue';
import { Disabled } from '../../utils/types';
import { State } from './CheckboxProps';
import { IconMeriComponentCheckboxMinus, IconMeriComponentCheckboxDone } from 'meri-icon'
import { CheckboxGroupKey } from "../../checkBoxGroup/src/CheckboxGroup"
const CheckboxProps = {
    // 禁用
    disabled: {
        type: Boolean as PropType<Disabled>
    },
    modelValue: {
        type: String as PropType<State>,
        default: State.uncheck
    },
    // 体积的大小
    size: {
        type: Number as PropType<number>,
        default: 14,
    },
    // 当前的标签 （ 配合Group 的时候需要使用 ）
    label: {
        type: [String, Number, Boolean] as PropType<string | number | boolean>,
    }
} as const;

const Checkbox = defineComponent({
    name: "Checkbox",
    props: CheckboxProps,
    emits: ['click', "input", "change", 'update:modelValue'],
    setup(props, { slots, attrs, emit }) {
        // const FormItemContext = inject(FormItemContextKey, undefined);

        // 获取父级的传递
        const parent = inject<{
            update: (val: string | number | boolean, state: State) => void;
            checked: (string | number | boolean)[];
        }>("CheckboxGroupKey", undefined);

        // 当前复选框的选中状态
        const checked = computed(() => {

            // 如果父级广播的了对应得信息
            if (parent && parent.checked && Array.isArray(parent.checked) && props.label) {
                return parent.checked.includes(props.label) ? State.checked : State.uncheck;
            }

            // 获取当前的选中值
            if (props.modelValue !== void 0) {
                return props.modelValue;
            }
        })

        return () => {
            const onClick = (event: Event) => {
                if (props.disabled) {
                    event.preventDefault();
                    return;
                }

                event.stopPropagation();
                // 获取当前选择的状态
                const state = checked.value === State.checked ? State.uncheck : State.checked;
                emit('click', state, event);
                emit('change', state, event);
                emit('update:modelValue', state);

                if (parent && parent.update) {
                    if (props.label !== void 0) {
                        parent.update(props.label, state)
                    }
                }
                // nextTick(() => {
                //     FormItemContext && FormItemContext?.validate('change').catch(() => { })
                // })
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
            if (checked.value === State.uncheck) {
                checkboxClass.push('border-gray')
                checkboxClass.push('bg-white')
            } else if (checked.value === State.checked) {
                icon = <IconMeriComponentCheckboxDone size={24}></IconMeriComponentCheckboxDone>
                checkboxClass.push('bg-blue')
            } else if (checked.value === State.notNull) {
                icon = <IconMeriComponentCheckboxMinus size={24}></IconMeriComponentCheckboxMinus>
                checkboxClass.push('bg-blue')
            }

            return (
                <div {...CheckboxProps}>
                    <span class={checkboxClass}>
                        {icon}
                    </span>
                    <span v-ellipsis class="m-checkbox-label">
                        {slots.default?.() || props.label}
                    </span>
                </div>
            )
        }
    }
})
export default Checkbox;