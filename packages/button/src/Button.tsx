/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-10-19 14:40:20
 * @Description: 头像组件
 */
import { defineComponent, h, ref, PropType, computed } from 'vue';
// import '../styles/index.less';

const buttonProps = {
    size: {
        type: [String, Number] as PropType<number | 'small' | 'medium' | 'large'>,
        default: 'medium'
    },
    type: {
        type: String as PropType<'primary' | 'success' | 'warning' | 'danger' | 'info' | 'text'>
    }
} as const;

const Button = defineComponent({
    name: "Button",
    props: buttonProps,
    setup(props, { slots }) {
        const classVars = 'm-button';
        const styleVars = computed(() => {
            const { size } = props;
            return {
                '--size': `var(--size-${size})`,
            }
        });
        return () => (
            <button class={classVars} style={styleVars as any}>{slots}</button>
        )
    }
})
export default Button;