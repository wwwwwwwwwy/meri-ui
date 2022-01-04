import { templateRef, useEventListener } from '@vueuse/core';
import { defineComponent, h, ref } from 'vue';
import { MIcon } from "../../components";
import inputProps from "./InputProps"

const Input = defineComponent({
    name: "Input",
    props: inputProps,
    emits: ["input", "focus", "blur", "update:modelValue"],
    setup(props, { slots, attrs, emit }) {

        const input = templateRef<HTMLElement>('input')

        // 绑定对应得事件回调
        useEventListener(input, 'input', (e: Event) => {
            if (e.target) emit("update:modelValue", (e.target as unknown as any).value)
            emit("input", e)
        })
        useEventListener(input, 'focus', (e) => emit("focus", e))
        useEventListener(input, 'blur', (e) => emit("blur", e))


        return () => {
            const disabled = props.disabled;
            // 获取按钮是Icon 合适对应得Button
            const classNames = ['m-input', 'error'];
            // 前图标
            let prefixIcon;
            // 后图标
            let suffixIcon;
            // 前文字
            let prefixText;
            // 后文字
            let suffixText;
            // 输入框的class
            let inputClassNames = ["input"];

            // 前图标
            if (slots.prefixIcon) {
                inputClassNames.push("prefix");
                prefixIcon = <div class="prefix-icon">{slots.prefixIcon()}</div>
            }

            // 后图标
            if (slots.suffixIcon) {
                inputClassNames.push("suffix")
                suffixIcon = <div class="suffix-icon">{slots.suffixIcon()}</div>
            }

            // 前内容
            if (slots.prefix) {
                prefixText = <div class="prefix-text">{slots.prefix()}</div>
            }

            if (slots.dropdown) {
                prefixText = <div class="dropdown">{slots.dropdown()}</div>
            }

            // 后内容
            if (slots.suffix) {
                suffixText = <div class="suffix-text">{slots.suffix()}</div>
            }

            // 计算输入框的样式
            if (!slots.prefix && !slots.dropdown) inputClassNames.push("border-radius-left")
            if (!slots.suffix) inputClassNames.push("border-radius-right")



            const DomProps = {
                ...attrs,
                disabled,
                class: classNames,
            };

            // 输入框所有的属性
            const inputAttrs = {
                ...attrs,
                class: inputClassNames,
                modelValue: props.modelValue,
                "update:modelValue": (e: any) => console.log(e)
            }

            return (
                <div class={classNames}>
                    {prefixText}
                    <div class="inner-input">
                        {prefixIcon}
                        <input ref="input" {...inputAttrs} value={props.modelValue} />
                        {suffixIcon}
                    </div>
                    {suffixText}
                </div>
            )
        }
    }
})
export default Input;