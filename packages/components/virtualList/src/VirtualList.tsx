import {
	defineComponent,
	PropType,
	h,
	ref,
	CSSProperties
} from 'vue'
import MScrollbar from '../../scrollbar'
import { ScrollbarProps, ScrollbarInstance } from '../../scrollbar'
import { virtualListProps } from './virtual-list-types'
import { VirtualListInst, VirtualListItemData, VirtualListScrollToOptions, VVirtualList } from 'vueuc'
export { type VirtualListInst } from 'vueuc'


const VirtualList = defineComponent({
	name: 'VirtualList',
	props: virtualListProps,
	setup(props) {
		const scrollbarInstRef = ref<ScrollbarInstance | null>(null)
		const virtualListInstRef = ref<VirtualListInst | null>(null)
		function updateScrollbar(): void {
			if (scrollbarInstRef.value)
				scrollbarInstRef.value.update()
		}

		function handleScroll(e: Event): void {
			updateScrollbar()
			props.onScroll?.(e)
		}

		function handleResize(e: ResizeObserverEntry): void {
			updateScrollbar()
			props.onResize?.(e)
		}

		function handleWheel(e: WheelEvent): void {
			props.onWheel?.(e)
		}

		function scrollTo(
			options: VirtualListScrollToOptions | number,
			y?: number
		): void {
			if (typeof options === 'number') {
				virtualListInstRef.value?.scrollTo(options, y ?? 0)
			}
			else {
				virtualListInstRef.value?.scrollTo(options)
			}
		}

		function getScrollContainer(): HTMLElement | null | undefined {
			console.log(virtualListInstRef.value?.listElRef);
			return virtualListInstRef.value?.listElRef
		}

		function getScrollContent(): HTMLElement | null | undefined {
			console.log(virtualListInstRef.value?.itemsElRef);
			return virtualListInstRef.value?.itemsElRef
		}
		return {
			scrollTo,
			scrollbarInstRef,
			virtualListInstRef,
			getScrollContainer,
			getScrollContent,
			handleScroll,
			handleResize,
			handleWheel
		}
	},
	render() {
		return (
			<MScrollbar
				{...this.scrollbarProps}
				ref="scrollbarInstRef"
				container={this.getScrollContainer}
				content={this.getScrollContent}>
				{{
					default: () => {
						return (
							<VVirtualList
								ref="virtualListInstRef"
								showScrollbar={false}
								items={this.items}
								itemSize={this.itemSize}
								itemResizable={this.itemResizable}
								itemsStyle={this.itemsStyle}
								visibleItemsTag={this.visibleItemsTag}
								visibleItemsProps={this.visibleItemsProps}
								ignoreItemResize={this.ignoreItemResize}
								keyField={this.keyField}
								defaultScrollKey={this.defaultScrollKey}
								defaultScrollIndex={this.defaultScrollIndex}
								paddingTop={this.paddingTop}
								paddingBottom={this.paddingBottom}
								onScroll={this.handleScroll}
								onResize={this.handleResize}
								onWheel={this.handleWheel}
							>
								{{
									default: ({
										item,
										index
									}: {
										item: VirtualListItemData
										index: number
									}) => this.$slots.default?.({ item, index })
								}}
							</VVirtualList>
						)
					}
				}}
			</MScrollbar>
		)
	}
})
export default VirtualList
