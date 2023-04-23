import { defineComponent, h, provide, reactive, toRefs } from 'vue'
import { Props } from './MonthDayPickerType'
import Popover from '../../popover'
import { useMonthDay } from './use-month-day'
import MonthDayPanel from './panel/MonthDayPanel'
import { IconMeriActionTime, IconMeriComponentCancel } from 'meri-icon'
export default defineComponent({
	name: 'MonthDayPicker',
	props: Props,
	emits: ['change', 'update:modelValue', 'clear'],
	setup(props, { slots, emit }) {
		const { boxClass, styleBox, startValue, popoverProps, changeValue } = useMonthDay(props, emit)
		const context = reactive({
			...toRefs(props),
			changeValue
		})
		provide('MonthDay', context)
		const elementDefault = () => {
			return (
				<div class={boxClass.value} style={styleBox.value}>
					<span class="m-month-day__prefix">
						{slots.prefix?.() || <IconMeriActionTime></IconMeriActionTime>}
					</span>
					<input
						class="m-month-day__input"
						type="text"
						readonly
						value={startValue.value}
						placeholder={props.placeholder}
					></input>
					{props.clearable ? (
						<span class="m-month-day__clear">
							{slots.clear?.() || <IconMeriComponentCancel></IconMeriComponentCancel>}
						</span>
					) : (
						''
					)}
				</div>
			)
		}
		return () => (
			<Popover {...popoverProps.value}>
				{{
					content: () => <MonthDayPanel></MonthDayPanel>,
					default: () => elementDefault()
				}}
			</Popover>
		)
	}
})
