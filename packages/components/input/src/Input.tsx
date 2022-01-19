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
        const classNames = ref(new Set(['m-input']));
        if (props.disabled) classNames.value.add("disabled");
        // 有错误信息是添加错误信息
        if (props.errorText) classNames.value.add("error");

        // 绑定对应得事件回调
        useEventListener(input, 'input', (e: Event) => {

            if ((input.value.scrollTop + input.value.clientHeight) <= (input.value.scrollHeight - 18)) {
                input.value.scrollTop = input.value.scrollHeight - input.value.clientHeight;
            }

            if (e.target) emit("update:modelValue", (e.target as unknown as any).value)
            emit("input", e)
        })
        // 获取焦点事件
        useEventListener(input, 'focus', (e) => {
            classNames.value.add("focus");
            emit("focus", e)
        })
        // 失去焦点事件
        useEventListener(input, 'blur', (e) => {
            classNames.value.delete("focus");
            emit("blur", e)
        })
        // active
        useEventListener(input, 'active', (e) => {
            classNames.value.delete("active");
        })


        return () => {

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
            // 清理按钮
            let clear;

            // 前图标
            if (slots.prefixIcon) {
                prefixIcon = <div class="prefix-icon">{slots.prefixIcon()}</div>
            }

            // 后图标
            const hasClear = props.clear && props.type === "input" && props.modelValue?.length;
            if (slots.suffixIcon || hasClear) {
                suffixIcon = <div class="suffix-icon">{hasClear ? <MIcon class="clear" onClick={() => emit("update:modelValue", "")} type="IconSolidFail"></MIcon> : null}{slots.suffixIcon ? slots.suffixIcon() : null}</div>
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

            // 报错信息
            const message = props.errorText ? <span class="message">{props.errorText}</span> : null;

            if (props.errorText) {
                classNames.value.add("error");
            } else {
                classNames.value.delete("error");
            }



            const DomProps = {
                ...attrs,
                class: classNames.value,
            };

            // 输入框所有的属性
            const inputAttrs = {
                ...attrs,
                class: inputClassNames,
                modelValue: props.modelValue,
                "update:modelValue": (e: any) => console.log(e)
            }

            // 输入框
            let input = null;
            let total = null;
            if (props.type === "input") {
                input = <input ref="input" {...inputAttrs} value={props.modelValue} />;
            } else {
                input = <textarea auto-height="true" ref="input" {...inputAttrs} value={props.modelValue} />;
                if (props.maxlength) {
                    const totalClassList = ["total"];
                    if (props.modelValue && props.modelValue?.length > props.maxlength) {
                        totalClassList.push("over-color");
                    }
                    total = <span class={totalClassList}>{
                        props.modelValue?.length ? <span class="init-color">{props.modelValue?.length}</span> : props.modelValue?.length
                    }/{props.maxlength}</span>;
                }
            }

            return (
                <div class={Array.from(classNames.value)}>
                    {prefixText}
                    <div class="inner-input">

                        {prefixIcon}
                        {input}
                        {total}
                        {suffixIcon}
                    </div>
                    {suffixText}
                    {message}
                </div>
            )
        }
    }
})
export default Input;