import { ExtractPropTypes, PropType } from 'vue'
import { PopoverProps } from '../../popover/src/popover-types'

export interface ListItem {
	id: any
	name: string
	type?: string
}

export const selectCreateProps = {
	modelValue: {
		type: [Array, String] as PropType<ListItem[] | string>,
		required: true,
		default: () => []
	},
	searchValue: {
		type: String as PropType<string>
	},
	clearable: {
		type: Boolean as PropType<boolean>,
		default: true
	},
	options: {
		type: Array as PropType<ListItem[]>,
		default: () => []
	},
	width: {
		type: String as PropType<string>,
		default: '240px'
	},
	disabled: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	placeholder: {
		type: String as PropType<string>,
		default: '请选择'
	},
	searchPlaceholder: {
		type: String as PropType<string>,
		default: '搜索或添加选项'
	},
	panelHeader: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	optionTypeTab: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	tabDataAndOptions: {
		type: Object as PropType<
			{ id: string; name: string; disabled: boolean; renderSlot: any; options: ListItem[] }[]
		>,
		default: () => ({ options: [] })
	},
	maxHeight: {
		type: [String, Number] as PropType<string | number>,
		default: 280
	},
	tabAttrs: {
		type: Object as PropType<any>,
		default: () => ({})
	},
	popoverAttrs: {
		type: Object as PropType<PopoverProps>,
		default: () => ({ showArrow: false })
	},
	multiple: {
		type: Boolean as PropType<boolean>,
		default: true
	},
	repeat: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	disabledDraggable: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	autoCreateOption: {
		type: Boolean as PropType<boolean>,
		default: true
	}
}

export type SelectCreateProps = ExtractPropTypes<typeof selectCreateProps>
