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
    // title
    title: {
        type: String,
        default: ""
    },
    width: {
        type: Number,
    },
    height: {
        type: Number
    }
} as const;

const Button = defineComponent({
    name: "Button",
    props: buttonProps,
    emits: ['click'],
    setup(props, { slots, attrs, emit }) {

        const styleVars = computed(() => {

            return {
                // width: `${width}px`,
                // height: `${height}px`
            }
        });

        return () => {


            const title = props.title;
            const disabled = props.disabled;

            const classNames = [' bg-blue-500'];

            // 普通按钮
            // 添加背景演示
            classNames.push(props.type)
            // 添加大小
            classNames.push(props.size)
            // 添加形状
            if (props.shape) classNames.push(props.shape)

            const buttonProps = {
                ...attrs,
                title,
                disabled,
                // onClick: handleClick,
            };

            if (props.type === ButtonType.primary) {
                return (
                    <button class="bg-type-primary" style={styleVars.value}>
                        {slots.default?.()}
                    </button>
                )
            }

            return (
                <button class="m-button m-button-primary" style={styleVars.value}>
                    {slots.default?.()}
                </button>
            )
        }
    }
})
export default Button;