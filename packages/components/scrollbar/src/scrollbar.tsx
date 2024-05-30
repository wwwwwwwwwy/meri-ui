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
		const boxRef = ref<HTMLDivElement>()
		const resizeRef = ref<HTMLElement>()
		const sizeWidth = ref('0')
		const sizeHeight = ref('0')
		const scrollTop = ref(0)
		const scrollLeft = ref(0)
		const barRef = ref<BarInstance>()
		const ratioY = ref(1)
		const ratioX = ref(1)
		const style = computed<StyleValue>(() => {
			const style: CSSProperties = {}
			if (props.height) style.height = addUnit(props.height)
			if (props.maxHeight) style.maxHeight = addUnit(props.maxHeight)
			return [props.boxStyle, style]
		})
		const boxClass = computed(() => {
			return [
				props.boxClass,
				classNamespace('box'),
				{ [classNamespace('box--hidden-default')]: !props.native }
			]
		})
		const resizeClass = computed(() => {
			return [classNamespace('content'), props.contentClass]
		})
		const handleScroll = () => {
			if (boxRef.value) {
				barRef.value?.handleScroll(boxRef.value)
				scrollTop.value = boxRef.value.scrollTop
				scrollLeft.value = boxRef.value.scrollLeft
				emit('scroll', {
					scrollTop: boxRef.value.scrollTop,
					scrollLeft: boxRef.value.scrollLeft
				})
			}
		}
		function scrollTo(xCord: number, yCord?: number): void
		function scrollTo(options: ScrollToOptions): void
		function scrollTo(arg1: unknown, arg2?: number) {
			if (isObject(arg1)) {
				boxRef.value!.scrollTo(arg1)
			} else if (isNumber(arg1) && isNumber(arg2)) {
				boxRef.value!.scrollTo(arg1, arg2)
			}
		}
		const setScrollTop = (value: number | BOUNDARY) => {
			if (value === BOUNDARY) {
				boxRef.value!.scrollTop = boxRef.value?.scrollHeight!
			}
			if (!isNumber(value)) return
			boxRef.value!.scrollTop = value
		}
		const setScrollLeft = (value: number | BOUNDARY) => {
			if (value === BOUNDARY) {
				boxRef.value!.scrollLeft = boxRef.value?.scrollWidth!
			}
			if (!isNumber(value)) return
			boxRef.value!.scrollLeft = value
		}
		// 更新滚动条状态
		const update = () => {
			if (!boxRef.value) return
			const offsetHeight = boxRef.value.offsetHeight - BAROFFSET
			const offsetWidth = boxRef.value.offsetWidth - BAROFFSET

			const originalHeight = offsetHeight ** 2 / boxRef.value.scrollHeight
			const originalWidth = offsetWidth ** 2 / boxRef.value.scrollWidth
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
					; ({ stop: stopResizeObserver } = useResizeObserver(resizeRef, update))
					stopResizeListener = useEventListener('resize', update)
				}
			},
			{ immediate: true }
		)
		provide(
			scrollbarContextKey,
			reactive<any>({
				scrollbarElement: scrollbarRef,
				boxElement: boxRef
			})
		)
		watch(
			() => [props.maxHeight, props.height],
			() => {
				if (!props.native)
					nextTick(() => {
						update()
						if (boxRef.value) {
							barRef.value?.handleScroll(boxRef.value)
						}
					})
			}
		)
		watch(
			() => scrollLeft.value,
			() => {
				const width = boxRef.value?.scrollWidth! - boxRef.value?.clientWidth!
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
				const height = boxRef.value?.scrollHeight! - boxRef.value?.clientHeight!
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
		})
		onUpdated(() => update())
		expose({
			// 滚动条包裹的 ref 对象
			boxRef,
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
		return () => (
			<div ref={scrollbarRef} class="m-scrollbar">
				<div ref={boxRef} class={boxClass.value} style={style.value} onScroll={handleScroll}>
					<div ref={resizeRef} class={resizeClass.value} style={props.contentStyle as any}>
						{slots.default?.()}
					</div>
				</div>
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
