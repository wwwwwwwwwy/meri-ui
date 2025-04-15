import type { PropType, ExtractPropTypes, Ref } from 'vue'

export type TriggerType = 'click' | 'hover' | 'manually'
export type PopType = 'success' | 'error' | 'warning' | 'info' | 'default'
export type Placement =
	| 'top'
	| 'right'
	| 'bottom'
	| 'left'
	| 'top-start'
	| 'top-end'
	| 'right-start'
	| 'right-end'
	| 'bottom-start'
	| 'bottom-end'
	| 'left-start'
	| 'left-end'
export type OffsetOptions = { mainAxis?: number; crossAxis?: number }
export type ThemeType = 'dark' | 'light' | 'darkTransparent'
export type PopoverClass = string | Array<string> | Record<string, string>
export const popoverProps = {
	isOpen: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	position: {
		type: Array as PropType<Array<Placement>>,
		default: ['top']
	},
	placement: {
		type: String as PropType<Placement>,
		default: 'top'
	},
	offset: {
		type: [Number, Object] as PropType<number | OffsetOptions>,
		default: 8
	},
	content: {
		type: String as PropType<string>,
		default: ''
	},
	trigger: {
		type: String as PropType<TriggerType>,
		default: 'hover'
	},
	showAnimation: {
		type: Boolean as PropType<boolean>,
		default: true
	},
	mouseEnterDelay: {
		type: Number as PropType<number>,
		default: 150
	},
	mouseLeaveDelay: {
		type: Number as PropType<number>,
		default: 100
	},
	disabled: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	showArrow: {
		type: Boolean as PropType<boolean>,
		default: true
	},
	width: {
		type: String as PropType<string>,
	},
	height: {
		type: String as PropType<string>,
	},
	zIndex: {
		type: Number as PropType<number>,
	},
	popoverClass: {
		type: [String, Array, Object] as PropType<PopoverClass>,
		default: ''
	},
	theme: {
		type: String as PropType<ThemeType>,
		default: 'light'
	},
	transition: {
		type: String as PropType<string>,
		default: ''
	},
	userCapture: {
		type: Boolean as PropType<boolean>,
		default: true
	},
	virtualRef: Object as PropType<HTMLElement>,
	virtualTriggering: Boolean as PropType<boolean>,
	autoUpdatePosition: {
		type: Boolean as PropType<boolean>,
		default: true
	},
	arrowOverflow: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	mainAxis: {
		type: Boolean,
		default: true
	},
	isArrowCenter: {
		type: Boolean,
		default: true
	},
	enterable:{
		type: Boolean,
		default: true
	},
	observerDom: Object as PropType<HTMLElement>,
	mutationObserverDom: Object as PropType<HTMLElement>,
	appendTo: {
		type: [String, Object] as PropType<string | Ref<HTMLElement>>,
		default: ''
	},
	allowNesting: {
		type: Boolean,
		default: true
	},
	scrollHide: {
		type: Boolean,
		default: true
	}
}

export type PopoverProps = ExtractPropTypes<typeof popoverProps>

export interface UsePopoverEvent {
	placement: string
	handlePositionChange: (pos: Placement) => void
	onMouseenter: (e: { target: any }) => void
	onMouseleave: () => void
	manuallyHide: () => void
	manuallyOpen: (data: string) => void,
	quickLeave:  () => void,
	content: Ref<string>
}



export interface PopoverContext {
	classId: string
}
