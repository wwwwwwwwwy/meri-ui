import { ExtractPropTypes, PropType, Ref } from 'vue'
export type CollapseName = string | number
export const collapseProps = {
	modelValue: {
		type: Array as PropType<CollapseName[]>,
		default: () => []
	},
	accordion: {
		type: Boolean,
		default: false
	},
	headerPosition: {
		type: String,
		default: 'top'
	},
	iconPosition: {
		type: String,
		default: 'right'
	},
	hoverStyle: {
		type: Boolean,
		default: true
	},
	onlyIconClick: {
		type: Boolean,
		default: false
	},
	beforeClick: Function
} as const
export const collapseItemProps = {
	id: {
		type: [String, Number] as PropType<CollapseName>,
		default: ''
	},
	title: {
		type: String,
		default: ''
	},
	icon: {
		type: Object,
		default: () => undefined
	},
	disabled: {
		type: Boolean,
		default: false
	},
	headerPosition: {
		type: String,
		default: undefined
	},
	iconPosition: {
		type: String,
		default: undefined
	},
	hoverStyle: {
		type: Boolean,
		default: undefined
	},
	minHeight: {
		type: String,
		default: undefined
	},
	onlyIconClick: {
		type: Boolean,
		default: false
	}
} as const

export const collapseEmits = ['update:modelValue', 'change', 'click']
// Partial => 全部属性选填
export type CollapsePropsTypes = Partial<ExtractPropTypes<typeof collapseProps>>
export type CollapseItemPropsTypes = Partial<ExtractPropTypes<typeof collapseItemProps>>

export interface CollapseContext extends CollapsePropsTypes {
	activeIds: Ref<CollapseName[]>
	handleItemClick: (name: CollapseName) => void
}
export interface CollapseItemContext extends CollapseItemPropsTypes {}
