import { useElementBounding, useWindowSize, reactiveComputed } from '@vueuse/core'
import { CSSProperties, Ref, reactive, onUpdated, computed } from 'vue'
import { Flow } from '../../utils/types'
import { useZIndex } from '../../utils/z-index'
/**
 * 计算弹窗的最外层样式
 * @param size 当前参照物DOM
 * @param flow 当前的弹窗朝向
 * @param padding 当前弹窗的边距
 */
export const usePopupStyle = (
	target: Ref<HTMLElement>,
	topOffset = 0,
	padding = 4,
	align: undefined | Flow = undefined
) => {
	const rect = reactive(useElementBounding(target, { reset: false, immediate: true }))
	const windowsize = useWindowSize()
	onUpdated(() => {
		rect.update()
	})

	const cssStyleVars = reactiveComputed(() => {
		const { width, height, left, right, top, bottom, x, y } = rect
		const { width: widthScreen, height: heightScreen } = windowsize as any
		const { nextZIndex } = useZIndex()
		// 获取当前对象的宽高
		const cssStyleVars: CSSProperties = reactive({
			position: 'fixed',
			'z-index': nextZIndex as unknown as number
		})
		// 获取组件的中心点
		const centerY = top + height / 2
		const centerX = left + width / 2
		// 获取屏幕的宽高
		const screenHeight = heightScreen / 2
		const screenWidth = widthScreen / 2

		// 判断当前弹窗的朝向
		let vertical = centerY > screenHeight ? 'top' : 'bottom'
		let level = centerX > screenWidth ? 'Left' : 'Right'
		let flow = `${vertical}${level}`
		// 当前矩形的宽高
		// 获取其对应的定位和边距
		switch (align || flow) {
			case Flow.topLeft:
				cssStyleVars.top = `${y - topOffset}px`
				cssStyleVars.left = `${right}px`
				cssStyleVars.transform = 'translate(-100%,-100%)'
				cssStyleVars.paddingBottom = `${padding}px`
				break
			case Flow.topRight:
				cssStyleVars.top = `${y - topOffset}px`
				cssStyleVars.left = `${left}px`
				cssStyleVars.transform = 'translate(0,-100%)'
				cssStyleVars.paddingBottom = `${padding}px`
				break
			case Flow.bottomLeft:
				cssStyleVars.top = `${height + y + topOffset}px`
				cssStyleVars.left = `${right}px`
				cssStyleVars.transform = 'translate(-100%,0)'
				cssStyleVars.paddingTop = `${padding}px`
				break
			case Flow.bottomRight:
				cssStyleVars.top = `${height + y + topOffset}px`
				cssStyleVars.left = `${left}px`
				// cssStyleVars.transform = 'none'
				cssStyleVars.paddingTop = `${padding}px`
			default:
				break
		}
		return cssStyleVars
	})

	return { windowStyle: cssStyleVars }

	// 获取窗口的宽高
}
