/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-10-19 14:40:20
 * @Description: 头像组件
 */
import { defineComponent, h, ref, PropType, computed } from 'vue';
import { Disabled, Size, Type } from '../../utils/types';

const buttonProps = {
    // 尺寸
    size: {
        type: String as PropType<Size>,
        default: Size.medium
    },
    // 类型
    type: {
        type: String as PropType<Type>,
        default: Type.default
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

        const classVars = 'm-button';
        const styleVars = computed(() => {
            const { size, width: w, height: h } = props;
            let width, height: number;
            // 根据Size 计算大小
            switch (props.size) {
                case Size.large:
                    width = 82;
                    height = 40;
                    break;
                case Size.medium:
                    width = 80;
                    height = 32;
                    break;
                case Size.small:
                    width = 68;
                    height = 28;
                    break;
                default:
                    width = 80;
                    height = 32;
                    break;
            }
            // 如果外部传入直接使用外部的对应得值
            w && (width = w);
            h && (height = h);

            return {
                width: `${width}px`,
                height: `${height}px`
            }
        });

        return (...argu) => {
            console.log(argu)

            const title = props.title;
            const disabled = props.disabled;

            const buttonProps = {
                ...attrs,
                title,
                disabled,
                class: [
                    attrs.class,
                ],
                // onClick: handleClick,
            };

            return (
                <div class="w-20 text-green-500" style={styleVars.value}>
                    {slots.default?.()}
                </div>
            )
        }
    }
})
export default Button;