import { defineComponent, h, PropType } from 'vue';
import { useElementSize, templateRef } from '@vueuse/core';


const logoProps = {
    // 尺寸
    count: {
        type: Number as PropType<number>,
        default: 0
    },
} as const;

const Logo = defineComponent({
    name: "Logo",
    props: logoProps,
    emits: [],
    setup(props, { slots }) {

        const el = templateRef("el", null);
        const logo = templateRef("logo", null);
        const { width, height } = useElementSize(el)
        const { width: logoWidth, height: logoHeight } = useElementSize(logo)

        return () => {
            const R = width.value / 2;
            const r = logoHeight.value / 2;

            const skip = Math.sin(45) * R;
            const len = Math.floor(skip - r);

            const stlyeVars = {
                transform: `translate(${len}px,-${len}px)`
            }

            const countStr = props.count ? (props.count > 99 ? "99+" : props.count) : "";

            const classList = ["logo"];
            if (props.count) {
                classList.push("has");
            }

            return (
                <div class="m-logo" ref="el">
                    <div ref="logo" style={stlyeVars} class={classList}>{countStr}</div>
                    {slots.default?.()}
                </div>
            )
        }
    }
})
export default Logo;