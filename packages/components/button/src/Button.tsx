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
    // 是否需要边框
    border: {
        type: Boolean as PropType<boolean>,
        default: true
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

            const onClick = (e: any) => {
                console.log(e);
            }

            const title = props.title;
            const disabled = props.disabled;

            // 获取按钮是Icon 合适对应得Button
            const classNames = ['m-button'];
            // 添加边框
            if (props.border) classNames.push("border");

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
                onClick,
                class: classNames,
                style: styleVars
            };

            const varattrs = {

            }

            if (props.type === ButtonType.icon) {

                return (
                    <div {...buttonProps} style={styleVars.value}>
                        <span class="iconcreate"></span>
                    </div>
                )
            }

            return (
                <button  {...buttonProps} style={styleVars.value}>
                    {slots.default?.()}
                </button>
            )
        }
    }
})
export default Button;