/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-10-19 14:40:20
 * @Description: 头像组件
 */
import { defineComponent, h, ref, PropType, computed } from 'vue';
import { Disabled, Size } from '../../utils/types';
import { ButtonType, ButtonShape } from "./ButtonProps"

const buttonProps = {
    // 尺寸
    size: {
        type: String as PropType<Size>,
        default: Size.medium
    },
    // 类型
    type: {
        type: String as PropType<ButtonType>,
        default: ButtonType.default
    },
    // 圆角
    shape: {
        type: String as PropType<ButtonShape>
    },
    // 禁用
    disabled: {
        type: Boolean as PropType<Disabled>,
        default: false
    },
    icon: {
        type: Boolean as PropType<boolean>,
        default: false
    }
} as const;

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

            const disabled = props.disabled;

            // 获取按钮是Icon 合适对应得Button
            const classNames = ['m-button'];

            // 添加边框


            // 普通按钮
            // 添加背景演示
            classNames.push(props.type)
            // 添加大小
            classNames.push(props.size)
            // 
            if (props.icon) classNames.push("icon");
            // 添加形状
            if (props.shape) classNames.push(props.shape)

            const buttonProps = {
                ...attrs,
                disabled,
                onClick,
                class: classNames,
            };

            console.log(JSON.stringify(attrs));

            return (
                <button  {...buttonProps}>
                    {slots.default?.()}
                </button>
            )
        }
    }
})
export default Button;