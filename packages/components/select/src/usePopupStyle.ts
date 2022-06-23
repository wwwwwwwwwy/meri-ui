import { useElementBounding, useWindowSize, templateRef } from '@vueuse/core'
import { CSSProperties, Ref, ref, unref, reactive, watchEffect, computed } from 'vue'
import { Flow } from '../../utils/types'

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
	// 获取当前对象的宽高
	const { width, height, left, right, top, bottom, x, y } = useElementBounding(target.value)
	const { width: widthScreen, height: heightScreen } = useWindowSize()
	console.log('target====>', target, left, left.value)

	// 获取窗口的宽高

	// 获取组件的中心点
	const centerY = top.value + height.value / 2
	const centerX = left.value + width.value / 2
	// 获取屏幕的宽高
	const screenHeight = heightScreen.value / 2
	const screenWidth = widthScreen.value / 2

	// 判断当前弹窗的朝向
	let vertical = centerY > screenHeight ? 'top' : 'bottom'
	let level = centerX > screenWidth ? 'Left' : 'Right'
	let flow = `${vertical}${level}`
	console.log('flow', flow)
	// 当前矩形的宽高
	const windowStyle: Ref<CSSProperties> = computed(() => {
		const cssStyleVars: CSSProperties = {
			position: 'fixed',
			'z-index': 1
		}
		// 获取其对应的定位和边距
		switch (align || flow) {
			case Flow.topLeft:
				cssStyleVars.top = `${y.value + topOffset}px`
				cssStyleVars.left = `${right.value}px`
				cssStyleVars.transform = 'translate(-100%,-100%)'
				cssStyleVars.paddingBottom = `${padding}px`
				break
			case Flow.topRight:
				cssStyleVars.top = `${y.value + topOffset}px`
				cssStyleVars.left = `${left.value}px`
				cssStyleVars.transform = 'translate(0,-100%)'
				cssStyleVars.paddingBottom = `${padding}px`
				break
			case Flow.bottomLeft:
				cssStyleVars.top = `${height.value + y.value + topOffset}px`
				cssStyleVars.left = `${right.value}px`
				cssStyleVars.transform = 'translate(-100%,0)'
				cssStyleVars.paddingTop = `${padding}px`
				break
			case Flow.bottomRight:
				cssStyleVars.top = `${height.value + y.value + topOffset}px`
				cssStyleVars.left = `${left.value}px`
				cssStyleVars.paddingTop = `${padding}px`
			default:
				break
		}
		return cssStyleVars
	})

	console.log('cssobj', windowStyle)
	return {
		windowStyle
	}
}
