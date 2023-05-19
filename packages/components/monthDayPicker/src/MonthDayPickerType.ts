import { ExtractPropTypes, PropType } from 'vue'
import { PopoverProps } from '../../popover'

export const Props = {
	modelValue: {
		type: [String, Array] as PropType<string | string[]>,
		default: ''
	},
	clearable: Boolean,
	size: {
		type: String as PropType<'large' | 'default' | 'small'>,
		default: 'default'
	},
	isRange: Boolean,
	startPlaceholder: {
		type: String as PropType<string>,
		default: '请选择'
	},
	endPlaceholder: {
		type: String as PropType<string>,
		default: '请选择'
	},
	placeholder: {
		type: String as PropType<string>,
		default: '请选择'
	},
	rangeSeparator: {
		type: String as PropType<string>,
		default: '-'
	},
	format: {
		type: String as PropType<string>,
		default: 'MM.DD'
	},
	valueFormat: {
		type: String as PropType<string>,
		default: 'MM.DD'
	},
	arrowControl: Boolean,
	popoverAttrs: {
		type: Object as PropType<any>,
		default: {}
	},
	monthTitle: {
		type: String as PropType<string>,
		default: '月'
	},
	dayTitle: {
		type: String as PropType<string>,
		default: '日'
	}
}
export type PropsType = ExtractPropTypes<typeof Props>

export interface MonthDayContext extends PropsType {
	changeValue: (data: string | Array<string>) => void
}

export interface MonthDayListChildren {
	id: string
	name: string
}

export interface MonthDayList {
	id: string
	name: string
	children: MonthDayListChildren[]
}
