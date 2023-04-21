import dayjs from 'dayjs'
import { emit } from 'gulp'
import { isArray } from 'lodash'
import { computed, ref, watch } from 'vue'
import { PropsType } from './MonthDayPickerType'

export const useMonthDay = (
	props: PropsType,
	emit: (event: 'change' | 'update:modelValue' | 'clear', ...args: any[]) => void
) => {
	const boxClass = ref<string[]>([
		'm-month-day',
		'm-month-day__' + props.size,
		props.isRange ? 'm-month-day__range' : ''
	])
	const startValue = computed({
		get() {
			if (props.isRange) {
				return isArray(props.modelValue) ? getValueFormat(props.modelValue[0]) : ''
			}
			return getValueFormat(props.modelValue)
		},
		set() {}
	})
	const endValue = computed({
		get() {
			if (props.isRange) {
				return isArray(props.modelValue) ? getValueFormat(props.modelValue[1]) : ''
			}
			return ''
		},
		set() {}
	})
	const getValueFormat = (value: any) => value ? dayjs(value).format(props.format) : ''
	const changeValue = (data: string | Array<string>) => {
		emit('update:modelValue', data)
		emit('change', data)
	}
	const clearValue = () => {}
	const sizeVar = {
		default: 'var(--m-component-size)',
		small: 'var(--m-component-size-small)',
		large: 'var(--m-component-size-large)'
	}
	const styleBox = ref<Record<string, string>>({
		'--m-month-day-height': sizeVar[props.size]
	})
	const popoverProps = ref({
		trigger: 'click',
		class: 'm-month-day__popover',
		...props.popoverAttrs
	})
	return { boxClass, changeValue, clearValue, styleBox, startValue, endValue, popoverProps }
}
