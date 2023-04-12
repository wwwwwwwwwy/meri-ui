import type { ExtractPropTypes, PropType } from 'vue'

export const fixedOverlayProps = {
	modelValue: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	lockScroll: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	closeOnClickOverlay: {
		type: Boolean as PropType<boolean>,
		default: true
	}
} as const

export type FixedOverlayProps = ExtractPropTypes<typeof fixedOverlayProps>

export interface UseFixedOverlay {
	onClick: (e: Event) => void
}
