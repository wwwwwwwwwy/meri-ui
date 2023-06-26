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
		const wrapRef = ref<HTMLDivElement>()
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
			return [props.wrapStyle, style]
		})
		const wrapClass = computed(() => {
			return [
				props.wrapClass,
				classNamespace('wrap'),
				{ [classNamespace('wrap--hidden-default')]: !props.native }
			]
		})
		const resizeClass = computed(() => {
			return [classNamespace('view'), props.viewClass]
		})
		const handleScroll = () => {
			if (wrapRef.value) {
				barRef.value?.handleScroll(wrapRef.value)
				scrollTop.value = wrapRef.value.scrollTop
				scrollLeft.value = wrapRef.value.scrollLeft
				emit('scroll', {
					scrollTop: wrapRef.value.scrollTop,
					scrollLeft: wrapRef.value.scrollLeft
				})
			}
		}
		function scrollTo(xCord: number, yCord?: number): void
		function scrollTo(options: ScrollToOptions): void
		function scrollTo(arg1: unknown, arg2?: number) {
			if (isObject(arg1)) {
				wrapRef.value!.scrollTo(arg1)
			} else if (isNumber(arg1) && isNumber(arg2)) {
				wrapRef.value!.scrollTo(arg1, arg2)
			}
		}
		const setScrollTop = (value: number | BOUNDARY) => {
			if (value === BOUNDARY) {
				wrapRef.value!.scrollTop = wrapRef.value?.scrollHeight!
			}
			if (!isNumber(value)) return
			wrapRef.value!.scrollTop = value
		}
		const setScrollLeft = (value: number | BOUNDARY) => {
			if (value === BOUNDARY) {
				wrapRef.value!.scrollLeft = wrapRef.value?.scrollWidth!
			}
			if (!isNumber(value)) return
			wrapRef.value!.scrollLeft = value
		}
		// 更新滚动条状态
		const update = () => {
			if (!wrapRef.value) return
			const offsetHeight = wrapRef.value.offsetHeight - BAROFFSET
			const offsetWidth = wrapRef.value.offsetWidth - BAROFFSET

			const originalHeight = offsetHeight ** 2 / wrapRef.value.scrollHeight
			const originalWidth = offsetWidth ** 2 / wrapRef.value.scrollWidth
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
					;({ stop: stopResizeObserver } = useResizeObserver(resizeRef, update))
					stopResizeListener = useEventListener('resize', update)
				}
			},
			{ immediate: true }
		)
		provide(
			scrollbarContextKey,
			reactive<any>({
				scrollbarElement: scrollbarRef,
				wrapElement: wrapRef
			})
		)
		watch(
			() => [props.maxHeight, props.height],
			() => {
				if (!props.native)
					nextTick(() => {
						update()
						if (wrapRef.value) {
							barRef.value?.handleScroll(wrapRef.value)
						}
					})
			}
		)
		watch(
			() => scrollLeft.value,
			() => {
				if (scrollLeft.value === 0) {
					emit('scrollToBoundary', 'left')
				} else if (scrollLeft.value === wrapRef.value?.scrollWidth! - wrapRef.value?.clientWidth!) {
					emit('scrollToBoundary', 'right')
				}
			}
		)
		watch(
			() => scrollTop.value,
			() => {
				if (scrollTop.value === 0) {
					emit('scrollToBoundary', 'top')
				} else if (scrollTop.value === wrapRef.value?.scrollHeight! - wrapRef.value?.clientHeight!) {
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
			wrapRef,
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
				<div ref={wrapRef} class={wrapClass.value} style={style.value} onScroll={handleScroll}>
					<div ref={resizeRef} class={resizeClass.value} style={props.viewStyle as any}>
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
					></Bar>
				)}
			</div>
		)
	}
})
