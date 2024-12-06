import { CSSProperties, ExtractPublicPropTypes, PropType } from "vue"
import { ScrollbarProps } from "../../scrollbar"
import { VirtualListItemData } from "vueuc"

export const virtualListProps = {
	scrollbarProps: Object as PropType<ScrollbarProps>,
	items: {
		type: Array as PropType<VirtualListItemData[]>,
		default: () => []
	}, itemSize: {
		type: Number,
		required: true
	},
	itemResizable: Boolean,
	itemsStyle: [String, Object] as PropType<string | CSSProperties>,
	visibleItemsTag: {
		type: [String, Object] as PropType<string | object>,
		default: 'div'
	},
	visibleItemsProps: Object,
	ignoreItemResize: Boolean,
	onScroll: Function as PropType<(event: Event) => void>,
	onWheel: Function as PropType<(event: WheelEvent) => void>,
	onResize: Function as PropType<(entry: ResizeObserverEntry) => void>,
	defaultScrollKey: [Number, String] as PropType<number | string>,
	defaultScrollIndex: Number,
	keyField: {
		type: String,
		default: 'key'
	},
	paddingTop: {
		type: [Number, String] as PropType<number | string>,
		default: 0
	},
	paddingBottom: {
		type: [Number, String] as PropType<number | string>,
		default: 0
	},
} as const
export type VirtualListProps = ExtractPublicPropTypes<typeof virtualListProps>