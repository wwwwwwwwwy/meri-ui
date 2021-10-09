/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-09-04 17:25:50
 * @Description: Row
 */
import { h, defineComponent, computed, PropType } from 'vue';
import '../styles/index.css';

const rowProps = {
    xGap: {
        type: Number,
        default: 0
    },
    yGap: {
        type: Number,
        default: 0
    },
    cols: {
        type: Number,
        default: 0
    },
    justify: {
        type: String,
        default: 'center'
    },
    align: {
        type: String,
        default: 'center'
    },
} as const;

const Row = defineComponent({
    name: 'Row',
    props: rowProps,
    setup(props, { slots }) {
        const style = computed(() => {
            const { xGap, yGap, cols, justify, align } = props;
            return {
                '--xGap': xGap,
                '--yGap': yGap,
                '--cols': cols,
                '--justify': justify,
                '--align': align,
            }
        })
        return () => (
            <div class={'m-row'} style={style.value as any}>
                {slots.default?.()}
            </div>
        )
    }
})

export default Row;