import { defineComponent, h, PropType } from 'vue';
import { useElementSize, templateRef } from '@vueuse/core';


const logoProps = {
    // 尺寸
    count: {
        type: Number as PropType<number>,
        default: 0
    },
    show: {
        type: Boolean as PropType<boolean>,
        default: false
    }
} as const;

const Logo = defineComponent({
    name: "Logo",
    props: logoProps,
    emits: [],
    setup(props, { slots }) {

        const el = templateRef("el", null);
        const logo = templateRef("logo", null);
        const { width, } = useElementSize(el)
        const { width: logoWidth } = useElementSize(logo)

        return () => {
            // 大圆的半径
            const R = width.value / 2;
            // 小圆的半径
            const r = logoWidth.value / 2;

            const skip = Math.cos(Math.PI / 180 * 45) * R - r;

            const stlyeVars = {
                bottom: `calc(50% + ${skip}px)`,
                left: `calc(50% + ${skip}px)`,
            }

            const countStr = props.count ? (props.count > 99 ? "99+" : props.count) : "";

            const classList = ["logo"];
            if (props.count) {
                classList.push("has");
            }

            const logo = (countStr || props.show) ? <div ref="logo" style={stlyeVars} class={classList}>{countStr}</div> : null;

            return (
                <div class="m-logo" ref="el">
                    {logo}
                    {slots.default?.()}
                </div>
            )
        }
    }
})
export default Logo;