import { defineComponent, PropType, h, Fragment, toRefs, onMounted, defineExpose, getCurrentInstance, provide, reactive } from 'vue'
import { State } from '../../checkbox/src/CheckboxProps'

const radioGroupProps = {
    // 当前的值
    modelValue: {
        type: String as PropType<(string | number | boolean)>,
        required: true,
    },
} as const;

const RadioGroup = defineComponent({
    name: "RadioGroup",
    props: radioGroupProps,
    emits: ['update:modelValue', 'change'],
    setup(props, { emit, slots }) {

        // 获取当前的值
        const { modelValue } = toRefs(props)

        const update = (val: string, state: State) => {
			// 只有选中的时候才会触发
			if (state === State.checked) {
				emit('change', val)
				emit('update:modelValue', val)
			}
		}

        // 广播
        provide("RadioGroupKey", reactive({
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
export default RadioGroup;