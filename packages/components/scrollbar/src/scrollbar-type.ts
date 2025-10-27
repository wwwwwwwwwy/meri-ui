import type { ExtractPropTypes, PropType, StyleValue } from 'vue'
import type Scrollbar from './scrollbar.vue'
export const definePropType = <T>(val: any): PropType<T> => val
export const scrollbarProps = {
	height: {
		type: [String, Number],
		default: ''
	},
	maxHeight: {
		type: [String, Number],
		default: ''
	},
	native: {
		type: Boolean,
		default: false
	},
	boxStyle: {
		type: definePropType<StyleValue>([String, Object, Array]),
		default: ''
	},
	boxClass: {
		type: [String, Array],
		default: ''
	},
	contentClass: {
		type: [String, Array],
		default: ''
	},
	contentStyle: {
		type: [String, Array, Object],
		default: ''
	},
	noresize: Boolean, // 如果 container 尺寸不会发生变化，最好设置它可以优化性能
	tag: {
		type: String,
		default: 'div'
	},
	always: {
		type: Boolean,
		default: false
	},
	minSize: {
		type: Number,
		default: 20
	},
	barBackgroundColor: {
		type: String,
		default: 'transparent'
	},
	barYSize: {
		type: String,
		default: '6px'
	},
	barYHoverSize: {
		type: String,
		default: '8px'
	},
	barXSize: {
		type: String,
		default: '12px'
	},
	barXHoverSize: {
		type: String,
		default: '16px'
	},
	thumbColor: {
		type: String,
		default: 'rgba(196, 201, 207, 0.8)'
	},
	thumbHoverColor: {
		type: String,
		default: 'rgba(196, 201, 207, 1)'
	},
	container: Function as PropType<() => HTMLElement | null | undefined>,
	content: Function as PropType<() => HTMLElement | null | undefined>
}
export type ScrollbarProps = ExtractPropTypes<typeof scrollbarProps>

export type ScrollbarInstance = InstanceType<typeof Scrollbar>
