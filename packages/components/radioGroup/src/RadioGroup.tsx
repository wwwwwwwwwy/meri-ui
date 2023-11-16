import {
	defineComponent,
	PropType,
	h,
	Fragment,
	toRefs,
	onMounted,
	defineExpose,
	getCurrentInstance,
	provide,
	reactive,
	inject,
	nextTick
} from 'vue'
import { State } from '../../checkbox/src/CheckboxProps'
import { FormItemContextKey } from '../../components';

const radioGroupProps = {
	// 当前的值
	modelValue: {
		type: String as PropType<string | number | boolean>,
		required: true
	},
	cancel: {
		type: Boolean as PropType<boolean>,
		required: false
		// default: false
	}
} as const

const RadioGroup = defineComponent({
	name: 'RadioGroup',
	props: radioGroupProps,
	emits: ['update:modelValue', 'change'],
	setup(props, { emit, slots }) {
		const FormItemContext = inject(FormItemContextKey, undefined);
		// 获取当前的值
		const { modelValue } = toRefs(props)

		const update = (val: string, state: State) => {
			console.log(123123);
			// 如果单选框组允许取消选中
			if (props.cancel) {
				// 如果是选中则添加，取消则删除
				let newValue = state === State.checked ? val : null
				emit('change', newValue)
				emit('update:modelValue', newValue)
			} else {
				// 只有选中的时候才会触发
				if (state === State.checked) {
					emit('change', val)
					emit('update:modelValue', val)
				}
			}
			nextTick(() => {
				FormItemContext && FormItemContext?.validate('change').catch(() => { })
		})
		}

		// 广播
		provide(
			'RadioGroupKey',
			reactive({
				update,
				checked: modelValue
			})
		)

		return () => {
			// 渲染子模块
			return <>{slots.default && slots.default()}</>
		}
	}
})
export default RadioGroup
