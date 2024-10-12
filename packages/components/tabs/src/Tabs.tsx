/**
 * @Description:
 * @author: 邓红军
 * @date: 2022/7/4
 * @fileName: Tabs
 */
import {
	defineComponent,
	h,
	nextTick,
	PropType,
	computed,
	ref,
	resolveComponent,
	watch,
	inject,
	provide,
	toRefs
} from 'vue'
import { tabsProps } from './tabsProps'
import lineCop from './tabsLine'
import borderCop from './tabsBorder'
import segmentCop from './tabsSegment'

const Tabs = defineComponent({
	name: 'Tabs',
	props: tabsProps,
	emits: ['update:modelValue', 'change'],
	components: {
		lineCop,
		segmentCop,
		borderCop
	},
	setup(props, { slots, attrs, emit, expose }) {
		const tabRef = ref()
		// props
		const ps = ref({
			...props,
			onChange: (data: any) => {
				emit('update:modelValue', data.id)
				emit('change', data)
			}
		})

		//valueId
		const valueId = ref(props.modelValue)

		// 监听
		watch(
			() => props.modelValue,
			async cb => {
				await nextTick()
				valueId.value = cb
			}
		)

		watch(
			() => props.data,
			async cb => {
				ps.value.data = cb
			}
		)

		provide('valueId', valueId)
		expose({setBarStyle: () => tabRef.value?.setBarStyle()})
		return () => {
			return (
				// @ts-ignore
				<>{h(resolveComponent(props.type + 'Cop'), { ...ps.value, ref: tabRef }, { ...slots })}</>
			)
		}
	}
})
export default Tabs
