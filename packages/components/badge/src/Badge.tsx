/*
 * @Author: guoxiaohuan
 * @Date: 2023-03-27 20:52:16
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2023-12-29 20:00:49
 * @Description: 
 */
// @ts-nocheck
import { defineComponent, h, PropType } from 'vue';
import { useElementSize, templateRef } from '@vueuse/core';


const badgeProps = {
    // 尺寸
    count: {
        type: Number as PropType<number>,
        default: 0
    },
    show: {
        type: Boolean as PropType<boolean>,
        default: true
    },
    type: {
        default: false
    }
} as const;

const Badge = defineComponent({
    name: "Badge",
    props: badgeProps,
    emits: [],
    setup(props, { slots }) {

        const el = templateRef("el", null);
        const badge = templateRef("badge", null);
        const { width, } = useElementSize(el)
        const { width: badgeWidth } = useElementSize(badge)

        return () => {
            // 大圆的半径
            const R = width.value / 2;
            // 小圆的半径
            const r = badgeWidth.value / 2;

            const stlyeVars = (props.count && props.type != "dot") ? {
                top: `-6px`,
                right: `-${r - 1}px`,
            } : {
                top: `-1px`,
                right: `-1px`,
            }

            const countStr = (props.count && props.type != "dot") ? (props.count > 99 ? "99+" : props.count) : "";

            const classList = ["badge"];
            if (props.count && props.type != "dot") {
                if (props.count > 99) {
                    classList.push("has-99");
                } else {
                    classList.push("has");
                }
            }

            const badge = (props.show) ? <div ref="badge" style={stlyeVars} class={classList} type={props.type}>{countStr}</div> : null;

            return (
                <div class="m-badge" ref="el" >
                    {badge}
                    {slots.default?.()}
                </div>
            )
        }
    }
})
export default Badge;
