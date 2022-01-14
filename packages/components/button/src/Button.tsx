/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-10-19 14:40:20
 * @Description: 头像组件
 */
import { defineComponent, h } from 'vue';
import { ButtonType } from "./ButtonProps"
import MIcon from "../../icon/index";

import buttonProps from "./ButtonProps"

const Button = defineComponent({
    name: "Button",
    props: buttonProps,
    emits: ['click'],
    setup(props, { slots, attrs, emit }) {


        return () => {

            const onClick = (event: Event) => {
                if (props.disabled) {
                    event.preventDefault();
                    return;
                }
                emit('click', event);
            };

            // 获取按钮是Icon 合适对应得Button
            const classNames = ['m-button'];
            // 添加大小
            classNames.push(props.size)
            if (props.disabled) {
                classNames.push("disabled")
            }

            // 普通按钮
            // 添加背景演示
            if (props.type === ButtonType.primary) {
                classNames.push("bg-blue")
                classNames.push("font-white")
                classNames.push("padding")
            }
            if (props.type === ButtonType.default) {
                classNames.push("bg-white")
                classNames.push("font-gray")
                classNames.push("border-gray")
                classNames.push("padding")
            }
            if (props.type === ButtonType.error) {
                classNames.push("bg-red")
                classNames.push("font-white")
                classNames.push("padding")
            }
            if (props.type === ButtonType.link) {
                classNames.push("font-blue")
            }
            if (props.type === ButtonType.text) {
                classNames.push("font-gray")
            }

            if (props.loading === true) {
                classNames.push("loading")
            }

            const buttonProps = {
                ...attrs,
                onClick,
                class: classNames,
            };
 
            const loading = props.loading ? <MIcon size={props.size} type="IconLoad" rotate={true} /> : null;
            const textClass = props.loading ? ["opacity-0"] : [];
            return (
                <button  {...buttonProps}>
                    {loading}<span class={textClass}>{slots.default?.()}</span>
                </button>
            )
        }
    }
})
export default Button;