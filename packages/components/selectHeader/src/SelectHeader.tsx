import { templateRef, toRefs, useEventListener, useVModel } from '@vueuse/core';
import { defineComponent, h, ref, PropType, computed, CSSProperties, onBeforeMount, onMounted, toRef, customRef } from 'vue';
import { Disabled, Size } from '../../utils/types';
import { selectHeaderProps, selectHeaderEmits, selectHeaderSlots } from "./SelectHeaderProps"
import MInput from "../../input";
import { propsToRef } from "../../utils";
import { message } from 'gulp-typescript/release/utils';

const SelectHeader = defineComponent({
    name: "SelectHeader",
    props: selectHeaderProps,
    emits: selectHeaderEmits,
    slots: selectHeaderSlots,
    setup(props, { slots, attrs, emit }) {
        console.log("setup");
        // 获取按钮是Icon 合适对应得Select
        const classNames = ref(new Set(['m-select-header']));
        debugger;
        if (props.disabled) classNames.value.add("disabled");
        if (props.errorMessage) classNames.value.add("error");

        // 当前输入框
        const refInput = templateRef<HTMLElement | HTMLInputElement>('input', null);
        // 获取焦点事件
        const focus = (e: FocusEvent) => {
            emit("focus", e);
            classNames.value.add("focus");
            // classNames.value.delete("error");
        }
        // 失去焦点事件
        const blur = (e: FocusEvent) => {
            emit("blur", e);
            classNames.value.delete("focus");
        }
        useEventListener(refInput, "focus", focus);
        useEventListener(refInput, "blur", blur);

        // 当前图标
        // const refIcon = templateRef<HTMLElement>('icon', null);
        // const classNamesIcon = ref(new Set(["icon", 'IconUp']));

        // 展开收起的状态
        const open = propsToRef<boolean>(props, emit, 'open', false);

        const refTarget = templateRef<HTMLElement>("target", null);

        useEventListener(refTarget, "click", () => {
            open.value = !open.value;
        })

        const onClick = (event: Event) => {
            if (props.disabled) {
                event.preventDefault();
                return;
            }
            emit('click', event);
        };


        return () => {
            // 获取按钮是Icon 合适对应得Select

            const selectProps = {
                ...attrs,
                onClick,
                class: Array.from(classNames.value),
            };

            // 当前显示选中的内容
            let input;
            if (props.showSearch) {
                input = <input ref="input" class="innert_select" type="text" value={props.moduleValue} />;
            } else {
                input = <div class="innert_select">{props.moduleValue}</div>;
            }
            // 下拉图标

            const iconClassList = ["icon", 'IconUp'].concat((open.value ? '' : 'rotate'));
            const icon = <span class={iconClassList}></span>;

            // 错误信息
            const message = props.errorMessage ? <span class="message">{props.errorMessage}</span> : ""


            // 弹窗的内容
            return (
                <div  {...selectProps} ref="target">
                    {input}
                    {icon}
                    {message}
                </div>
            )
        }
    }
})
export default SelectHeader;