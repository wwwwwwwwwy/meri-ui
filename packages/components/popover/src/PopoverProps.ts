import { PropType, ExtractPropTypes, Prop } from 'vue'
import { PositionEnum, PositionType } from './type'

export const popoverProps = {
	content: {
		type: String as PropType<string>,
		default: ''
	},
	title: {
		type: String as PropType<string>,
		default: ''
	},
	iconType: {
		type: String as PropType<string>,
		default: 'info'
	},
	isNotification: {
		type: Boolean,
		default: false
	},
	notificationText: {
		type: String as PropType<string>,
		default: ''
	},
	isConfirm: {
		type: Boolean,
		default: false
	},
	confirmText: {
		type: String as PropType<string>,
		default: '确定'
	},
	isCancel: {
		type: Boolean,
		default: false
	},
	cancelText: {
		type: String as PropType<string>,
		default: '取消'
	},
	isDelete: {
		type: Boolean,
		default: false
	},
	deleteText: {
		type: String as PropType<string>,
		default: '删除'
	},
	trigger: {
		type: String as PropType<'hover' | 'click' | 'manual' | 'focus' | 'context-menu'>,
		default: 'hover'
	},
	showArrow: {
		type: Boolean,
		default: true
	},
	placement: {
		type: String as PropType<PositionType>,
		default: PositionEnum.top
	},
	width: String,
	visible: {
		type: Boolean,
		default: null
	},
	padding: {
		type: String,
		default: '8px 12px'
	},
	spaceArrow: {
		type: Number,
		default: 10
	},
	radius: {
		type: String,
		default: '8px'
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
	close: Function,
	zIndex: Number,
	animated: {
		type: Boolean,
		default: true
	},

	onSelect: {
		type: Function
	},
	beforeClose: Function,
	type: {
		type: String as PropType<'text' | 'button'>,
		default: 'text'
	},
	text: String,
	emptyText: {
		type: String,
		default: '无数据'
	},
	showSearch: Boolean
} as const
export type popoverProps = ExtractPropTypes<typeof popoverProps>
