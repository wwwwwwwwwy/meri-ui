/*
 * @Author: guoxiaohuan
 * @Date: 2023-03-27 20:52:16
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2023-03-30 17:48:21
 * @Description: 
 */

import { defineComponent, ref, h, provide, toRefs, reactive } from 'vue'
import { stepsProps } from './StepsProps'

const Steps = defineComponent({
    name: 'Steps',
    props: stepsProps,
    emits: ['update:modelValue', 'change'],
    setup(props, { slots, emit }) {
        const active = ref(props.modelValue)
        const changeModel = (data: any, event: any) => {
            active.value = data.index
            emit('update:modelValue', data.index)
            emit('change', data, event)
        }
        provide('parentProps', reactive({ ...toRefs(props), changeModel }))
        provide('activeStep', active)
        return () => {
            return (
                <div class={['m-steps', `m-steps-${props.layout}`]} > {slots.default?.()}</div>
            )
        }
    }
})

export default Steps
