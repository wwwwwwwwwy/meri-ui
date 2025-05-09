import { computed, defineComponent, ref, h, watch, nextTick, provide, reactive, onMounted, onUpdated } from 'vue'
import type { CSSProperties, StyleValue } from 'vue'
import { scrollbarProps } from './scrollbar-type'
import { isNumber, isStringNumber, isString, isObject } from '../../utils/types'
import { BarInstance } from './bar-types'
import Bar from './bar'
import { BAROFFSET, BOUNDARY, classNamespace } from './utils'
import { useEventListener, useResizeObserver } from '@vueuse/core'
import { scrollbarContextKey } from './constants'
let stopResizeObserver: (() => void) | undefined = undefined
let stopResizeListener: (() => void) | undefined = undefined
export function addUnit(value?: string | number, defaultUnit = 'px') {
	if (!value) return ''
	if (isNumber(value) || isStringNumber(value)) {
		return `${value}${defaultUnit}`
	} else if (isString(value)) {
		return value
	}
}
export default defineComponent({
	name: 'Scrollbar',
	props: scrollbarProps,
	emits: ['scroll', 'scrollToBoundary'],
	setup(props, { emit, expose, slots }) {
		const scrollbarRef = ref<HTMLDivElement>()
		const containerRef = ref<HTMLDivElement>()
		const contentRef = ref<HTMLElement>()
		const sizeWidth = ref('0')
		const sizeHeight = ref('0')
		const scrollTop = ref(0)
		const scrollLeft = ref(0)
		const barRef = ref<BarInstance>()
		const ratioY = ref(1)
		const ratioX = ref(1)
		const containerStyle = computed<StyleValue>(() => {
			const containerStyle: any = {}
			if (props.height) containerStyle.height = addUnit(props.height)
			if (props.maxHeight) containerStyle.maxHeight = addUnit(props.maxHeight)
			return [props.boxStyle, containerStyle]
		})
		const containerClass = computed(() => {
			return [
				props.boxClass,
				classNamespace('box'),
				{ [classNamespace('box--hidden-default')]: !props.native }
			]
		})
		const contentClass = computed(() => {
			return [classNamespace('content'), props.contentClass]
		})
		const mergedContainerRef = computed(() => {
			const { container } = props
			if (container)
				return container()
			return containerRef.value
		})
		const mergedContentRef = computed(() => {
			const { content } = props
			if (content)
				return content()
			return contentRef.value
		})
		const handleScroll = () => {
			if (mergedContainerRef.value) {
				barRef.value?.handleScroll(mergedContainerRef.value)
				scrollTop.value = mergedContainerRef.value.scrollTop
				scrollLeft.value = mergedContainerRef.value.scrollLeft
				emit('scroll', {
					scrollTop: mergedContainerRef.value.scrollTop,
					scrollLeft: mergedContainerRef.value.scrollLeft
				})
			}
		}
		function scrollTo(xCord: number, yCord?: number): void
		function scrollTo(options: ScrollToOptions): void
		function scrollTo(arg1: unknown, arg2?: number) {
			if (isObject(arg1)) {
				mergedContainerRef.value!.scrollTo(arg1)
			} else if (isNumber(arg1) && isNumber(arg2)) {
				mergedContainerRef.value!.scrollTo(arg1, arg2)
			}
		}
		const setScrollTop = (value: number | BOUNDARY) => {
			if (value === BOUNDARY) {
				mergedContainerRef.value!.scrollTop = mergedContainerRef.value?.scrollHeight!
			}
			if (!isNumber(value)) return
			mergedContainerRef.value!.scrollTop = value
		}
		const setScrollLeft = (value: number | BOUNDARY) => {
			if (value === BOUNDARY) {
				mergedContainerRef.value!.scrollLeft = mergedContainerRef.value?.scrollWidth!
			}
			if (!isNumber(value)) return
			mergedContainerRef.value!.scrollLeft = value
		}
		// 更新滚动条状态
		const update = () => {
			if (!mergedContainerRef.value) return
			const offsetHeight = mergedContainerRef.value.offsetHeight - BAROFFSET
			const offsetWidth = mergedContainerRef.value.offsetWidth - BAROFFSET

			const originalHeight = offsetHeight ** 2 / mergedContainerRef.value.scrollHeight
			const originalWidth = offsetWidth ** 2 / mergedContainerRef.value.scrollWidth
			const height = Math.max(originalHeight, props.minSize)
			const width = Math.max(originalWidth, props.minSize)

			ratioY.value = originalHeight / (offsetHeight - originalHeight) / (height / (offsetHeight - height))
			ratioX.value = originalWidth / (offsetWidth - originalWidth) / (width / (offsetWidth - width))

			sizeHeight.value = height + BAROFFSET < offsetHeight ? `${height}px` : ''
			sizeWidth.value = width + BAROFFSET < offsetWidth ? `${width}px` : ''
		}
		watch(
			() => props.noresize,
			(noresize: boolean) => {
				if (noresize) {
					stopResizeObserver?.()
					stopResizeListener?.()
				} else {
					; ({ stop: stopResizeObserver } = useResizeObserver(mergedContentRef, update))
					stopResizeListener = useEventListener('resize', update)
				}
			},
			{ immediate: true }
		)
		provide(
			scrollbarContextKey,
			reactive<any>({
				scrollbarElement: scrollbarRef,
				boxElement: mergedContainerRef
			})
		)
		watch(
			() => [props.maxHeight, props.height],
			() => {
				if (!props.native)
					nextTick(() => {
						update()
						if (mergedContainerRef.value) {
							barRef.value?.handleScroll(mergedContainerRef.value)
						}
					})
			}
		)
		watch(
			() => scrollLeft.value,
			() => {
				const width = mergedContainerRef.value?.scrollWidth! - mergedContainerRef.value?.clientWidth!
				if (scrollLeft.value === 0) {
					emit('scrollToBoundary', 'left')
				} else if (Math.abs(width - scrollLeft.value) < 1) {
					emit('scrollToBoundary', 'right')
				}
			}
		)
		watch(
			() => scrollTop.value,
			() => {
				const height = mergedContainerRef.value?.scrollHeight! - mergedContainerRef.value?.clientHeight!
				if (scrollTop.value === 0) {
					emit('scrollToBoundary', 'top')
				} else if (Math.abs(height - scrollTop.value) < 1) {
					emit('scrollToBoundary', 'bottom')
				}
			}
		)
		onMounted(() => {
			if (!props.native)
				nextTick(() => {
					update()
				})
			if (props.container) {
				mergedContainerRef.value?.addEventListener('scroll', handleScroll)
			}
		})
		onUpdated(() =>{
			nextTick(() => {
				requestAnimationFrame(() => {
					update()
				})
			})
		})
		expose({
			// 滚动条包裹的 ref 对象
			boxRef: containerRef,
			// 手动更新滚动条状态
			update,
			// 滚动到一组特定坐标
			scrollTo,
			// 设置滚动条到顶部的距离
			setScrollTop,
			// 设置滚动条到左边的距离
			setScrollLeft,
			// 触发滚动事件
			handleScroll
		})
		const containerRender = () => {
			return props.container ?
				slots.default?.() :
				(<div ref={containerRef} class={containerClass.value} style={containerStyle.value} onScroll={handleScroll}>
					<div ref={contentRef} class={contentClass.value} style={props.contentStyle as any}>
						{slots.default?.()}
					</div>
				</div>)
		}
		return () => (
			<div ref={scrollbarRef} class="m-scrollbar">
				{containerRender()}
				{!props.native && (
					<Bar
						ref={barRef}
						height={sizeHeight.value}
						width={sizeWidth.value}
						ratioX={ratioX.value}
						ratioY={ratioY.value}
						always={props.always}
						barBackgroundColor={props.barBackgroundColor}
						barSize={props.barSize}
						barHoverString={props.barHoverString}
						thumbColor={props.thumbColor}
						thumbHoverColor={props.thumbHoverColor}
					></Bar>
				)}
			</div>
		)
	}
})
