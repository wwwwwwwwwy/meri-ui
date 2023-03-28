import { defineComponent, PropType, h, Fragment, toRefs, onMounted, defineExpose, getCurrentInstance, provide, watch, computed, reactive, InjectionKey } from 'vue'
import { State } from '../../checkbox/src/CheckboxProps'

export const CheckboxGroupKey = Symbol('CheckboxGroupKey')

export default defineComponent({
    name: 'CheckboxGroup',
    props: {
        // 当前的值
        modelValue: {
            type: Array as PropType<(string | number | boolean)[]>,
            required: true,
        },
    },
    emits: ['update:modelValue', 'change'],
    setup(props, { emit, slots }) {
        // 获取当前的值
        const { modelValue } = toRefs(props)

        const update = (val: string | number | boolean, state: State) => {

            const newValue = [...props.modelValue]
            // 如果是选中则添加，取消则删除
            if (state === State.checked) {
                newValue.push(val)
            } else {
                const index = newValue.indexOf(val)
                newValue.splice(index, 1)
            }
            emit('change', newValue)
            emit('update:modelValue', newValue)
        }

        // 广播
        provide("CheckboxGroupKey", reactive({
            update,
            checked: modelValue
        }))

        return () => {
            // 渲染子模块
            return (
                <>
                    {slots.default && slots.default()}
                </>
            )
        }

    }
})