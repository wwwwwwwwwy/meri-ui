/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-09-04 15:25:22
 * @Description: Col
 */
import { h, computed, defineComponent } from 'vue';

const colProps = {
    span: {
        type: Number,
        default: 24,
    },
    offset: {
        type: Number,
        default: 0,
    }
} as const;


const Col = defineComponent({
    name: 'Col',
    props: colProps,
    setup(props, { slots }) {

        const style = computed(() => {
            return {}
        })

        return () => (
            <div>{slots.default?.()}</div>
        )
    },
})

export default Col;
