import { PropType, ExtractPropTypes, Prop } from 'vue'
import { PositionEnum, PositionType } from './type'

export const tipsProps = {
	content: {
		type: String as PropType<string>,
		default: ''
	},
	trigger: {
		type: String as PropType<'hover' | 'click' | 'manual' | 'focus' | 'context-menu'>,
		default: 'hover'
	},
	effect: {
		type: String as PropType<string>,
		default: 'dark'
	},
	width: {
		type: Number as PropType<number>,
		default: 0
	},
	height: {
		type: Number as PropType<number>,
		default: 0
	},
	placement: {
		type: String as PropType<PositionType>,
		default: PositionEnum.top
	},
	visible: {
		type: Boolean,
		default: null
	},
	spaceArrow: {
		type: Number,
		default: 10
	},
	isAlignment: {
		type: Boolean,
		default: false
	},
	displayDirective: {
		type: String as PropType<'if' | 'show'>,
		default: 'show'
	},
	beforeShow: Function,
	show: Function,
	beforeClose: Function,
	close: Function,
	zIndex: Number,
	animated: {
		type: Boolean,
		default: true
	},
	onSelect: {
		type: Function
	}
} as const
export type tipsProps = ExtractPropTypes<typeof tipsProps>
