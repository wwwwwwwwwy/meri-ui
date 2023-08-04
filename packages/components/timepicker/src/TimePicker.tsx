/*
 * @Author: zhangjiaqi
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: chenpeng chenpeng@persagy.com
 * @LastEditTime: 2023-08-04 11:22:57
 * @Description: 时间组件
 */
import { defineComponent, h, inject, nextTick, PropType, StyleValue } from 'vue';
import { TimePickerProps } from './TimePickerProps';
import TimePickerTrigger from './TimePickerTrigger';
import { FormItemContextKey } from '../../utils/injectionKey';
const TimePicker = defineComponent({
    name: "TimePicker",
    components: {
        TimePickerTrigger,
    },
    props: TimePickerProps,
    emits: ['change', 'update:modelValue','clearTime'],
    setup(props, { slots, attrs, emit }) {
        const FormItemContext = inject(FormItemContextKey, undefined)
        const change = (v: string) => {
            emit('change', v)
            emit('update:modelValue', v)
            nextTick(()=>{
                FormItemContext && FormItemContext?.validate('change').catch(() => { })
            })
        }
        const clearTime = () => {
            emit('update:modelValue', '')
            emit('clearTime','')
            nextTick(()=>{
                FormItemContext && FormItemContext?.validate('change').catch(() => { })
            })
        }

        const classNames = ['m-time-picker']

        return () => {
            return (
                <div ref="target" class={classNames}>
                    <TimePickerTrigger v-model={props.modelValue} {...props} onChange={change} onClearTime ={clearTime}></TimePickerTrigger>
                </div>
            )
        }
    }
})
export default TimePicker;