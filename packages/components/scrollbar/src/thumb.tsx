import { computed, defineComponent, ref, h, Transition, inject, onBeforeUnmount, toRef, watch, CSSProperties } from 'vue'
import { thumbProps } from './thumb-types'
import { BAROFFSET, BAR_VAR, classNamespace, renderThumbStyle } from './utils'
import { scrollbarContextKey } from './constants'
import { isClient, useEventListener } from '@vueuse/core'
import { toNumber } from 'lodash'
export default defineComponent({
	props: thumbProps,
	setup(props, { expose, attrs }) {
		const instance = ref<HTMLDivElement>()
		const thumb = ref<HTMLDivElement>()
		const visible = ref(false)
		const scrollbar = inject(scrollbarContextKey)!
		const thumbState = ref<Partial<Record<'X' | 'Y', number>>>({})
		let cursorDown = false
		let cursorLeave = false
		let originalOnSelectStart: ((this: GlobalEventHandlers, ev: Event) => any) | null = isClient
			? document.onselectstart
			: null
		const bar = computed(() => BAR_VAR[props.vertical ? 'vertical' : 'horizontal'])
		const barStyle = computed(() => {
			const hoverSize: string | undefined = props.barSize?.split('px')?.[0]
			const style: CSSProperties = {
				backgroundColor: props.barBackgroundColor,
				'--m-scrollbar-bar-size': props.barSize,
				'--m-scrollbar-hover-bar-size': props.barHoverSize,
				'--m-scrollbar-bg-color': props.thumbColor,
				'--m-scrollbar-hover-bg-color': props.thumbHoverColor,
				'--m-scrollbar-border-radius': hoverSize ? (toNumber(hoverSize) / 2) + 'px' : '8px'
			}
			if (props.always || visible.value) {
			} else {
				style.display = 'none'
			}
			return style
		})
		const thumbStyle = computed(() =>
			renderThumbStyle({
				size: props.size,
				move: props.move,
				bar: bar.value
			})
		)
		const offsetRatio = computed(
			() =>
				// offsetRatioX = 滑块的初始宽度 / 滑块的当前宽度 / ratioX
				// offsetRatioY = 滑块的初始高度 / 滑块的初始高度 / ratioY
				// instance height = box高度 - BAROFFSET
				instance.value![bar.value.offset] ** 2 /
				scrollbar.boxElement![bar.value.scrollSize] /
				props.ratio! /
				thumb.value![bar.value.offset]
		)
		// 点击滑块事件
		const clickThumbHandler = (e: MouseEvent) => {
			// prevent click event of middle and right button
			e.stopPropagation()
			if (e.ctrlKey || [1, 2].includes(e.button)) return

			window.getSelection()?.removeAllRanges()
			startDrag(e)

			const el = e.currentTarget as HTMLDivElement
			if (!el) return
			thumbState.value[bar.value.axis] =
				el[bar.value.offset] - (e[bar.value.client] - el.getBoundingClientRect()[bar.value.direction])
		}
		// 点击轨道事件
		const clickTrackHandler = (e: MouseEvent) => {
			if (!thumb.value || !instance.value || !scrollbar.boxElement) return

			const offset = Math.abs(
				(e.target as HTMLElement).getBoundingClientRect()[bar.value.direction] - e[bar.value.client]
			)
			const thumbHalf = thumb.value[bar.value.offset] / 2
			const thumbPositionPercentage =
				((offset - thumbHalf) * 100 * offsetRatio.value) / instance.value[bar.value.offset]

			scrollbar.boxElement[bar.value.scroll] =
				(thumbPositionPercentage * scrollbar.boxElement[bar.value.scrollSize]) / 100
		}
		const startDrag = (e: MouseEvent) => {
			e.stopImmediatePropagation()
			cursorDown = true
			document.addEventListener('mousemove', mouseMoveDocumentHandler)
			document.addEventListener('mouseup', mouseUpDocumentHandler)
			originalOnSelectStart = document.onselectstart
			document.onselectstart = () => false
		}
		const mouseMoveDocumentHandler = (e: MouseEvent) => {
			if (!instance.value || !thumb.value) return
			if (cursorDown === false) return

			const prevPage = thumbState.value[bar.value.axis]
			if (!prevPage) return

			const offset = (instance.value.getBoundingClientRect()[bar.value.direction] - e[bar.value.client]) * -1
			const thumbClickPosition = thumb.value[bar.value.offset] - prevPage
			const thumbPositionPercentage =
				((offset - thumbClickPosition) * 100 * offsetRatio.value) / instance.value[bar.value.offset]
			scrollbar.boxElement[bar.value.scroll] =
				(thumbPositionPercentage * scrollbar.boxElement[bar.value.scrollSize]) / 100
		}

		const mouseUpDocumentHandler = () => {
			cursorDown = false
			thumbState.value[bar.value.axis] = 0
			document.removeEventListener('mousemove', mouseMoveDocumentHandler)
			document.removeEventListener('mouseup', mouseUpDocumentHandler)
			restoreOnselectstart()
			if (cursorLeave) visible.value = false
		}
		const mouseMoveScrollbarHandler = () => {
			cursorLeave = false
			visible.value = !!props.size
		}

		const mouseLeaveScrollbarHandler = () => {
			cursorLeave = true
			visible.value = cursorDown
		}
		onBeforeUnmount(() => {
			restoreOnselectstart()
			document.removeEventListener('mouseup', mouseUpDocumentHandler)
		})

		const restoreOnselectstart = () => {
			if (document.onselectstart !== originalOnSelectStart) document.onselectstart = originalOnSelectStart
		}

		useEventListener(toRef(scrollbar, 'scrollbarElement'), 'mousemove', mouseMoveScrollbarHandler)
		useEventListener(toRef(scrollbar, 'scrollbarElement'), 'mouseleave', mouseLeaveScrollbarHandler)
		return () => (
			<div
				style={barStyle.value}
				ref={instance}
				class={[classNamespace('bar'), `is-${bar.value.key}`]}
				onMousedown={clickTrackHandler}
			>
				<m-popover disabled={props.vertical} content="按住【shift】滚动滚轮，可横向滚动鼠标所在区域" showArrow={false} theme="darkTransparent">
					<div
						ref={thumb}
						class={classNamespace('thumb')}
						style={thumbStyle.value}
						onMousedown={clickThumbHandler}
					></div>
				</m-popover>
			</div>
		)
	}
})
