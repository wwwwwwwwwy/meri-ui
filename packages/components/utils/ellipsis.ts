/*
 * @Author: Devin
 * @Date: 2022-06-16 17:57:03
 * @LastEditors: chenpeng1 chenpeng1@persagy.com
 * @LastEditTime: 2025-06-03 11:36:18
 */
import { createApp, h, nextTick, ref } from 'vue'
import Popover from '../popover/src/Popover'
import Scrollbar from '../scrollbar/src/scrollbar'
import { uniqueId } from 'lodash'
let controller = new AbortController()
let oFragment: DocumentFragment
if (typeof document !== 'undefined') {
	// 区分运行环境，防止docs打包报错
	oFragment = document?.createDocumentFragment()
}
function hasEllipsis(el: HTMLElement, binding: any) {
	let isExceed = el.scrollWidth > el.offsetWidth
	if (!binding.value?.y) {
		isExceed = el.scrollWidth > el.offsetWidth || el.scrollHeight > el.offsetHeight
	}
	return isExceed
}
const handleFun = (el: any, binding: any) => {
	let app: any = null
	let enterTimer = 0
	let levelTimer = 0
	const options = binding.value || {}

	const createObj = () => ({
		id: uniqueId('PopoverEllipsisObj-'),
		instance: null,
		mouseenter() {
			clearTimeout(levelTimer)
			if (el.getAttribute('ellipsis-disabled') === 'true') return
			if (hasEllipsis(el, binding)) {
				enterTimer = window.setTimeout(() => {
					app = createAppFun()
					if (el.PopoverEllipsisObj) {
						el.PopoverEllipsisObj.instance = app.mount(oFragment as any)
						document.body.appendChild(oFragment)
						el.PopoverEllipsisObj.instance?.manuallyOpen()
					}
					clearTimeout(enterTimer)
				}, binding.value?.time || 400)
			}
		},
		mouseleave() {
			clearTimeout(enterTimer)
			clearTimeout(levelTimer)
			levelTimer = window.setTimeout(() => {
				el.PopoverEllipsisObj?.instance?.manuallyHide()
				clearTimeout(levelTimer)
				nextTick(() => {
					clear()
				})
			}, binding.value?.time || 400)
		}
	})
	el.PopoverEllipsisObj = createObj()

	function clear() {
		if (el.PopoverEllipsisObj) {
			el.PopoverEllipsisObj.instance = null
		}
		app?.unmount()
		app = null
	}
	function createAppFun() {
		const content = binding.value?.title ? binding.value?.title : el.innerHTML
		return createApp(
			h(
				Popover,
				{
					virtualTriggering: true,
					virtualRef: el,
					content,
					showArrow: false,
					theme: 'darkTransparent',
					trigger: 'manually',
					isOpen: false,
					autoUpdatePosition: false,
					appdenTo: 'body',
					...options,
					class: ['ellipsis-popover', ...(options.class || [])],
					title: '',
					onMouseEnter: () => {
						if (options?.enterable == undefined || options?.enterable) {
							clearTimeout(levelTimer)
						}
					},
					onMouseLeave: () => {
						el.PopoverEllipsisObj.instance?.manuallyHide()
						clear()
					}
				},
				{
					content: () =>
						h(Scrollbar, { class: 'ellipsis-popover-scrollbar', 'max-height': '420px' }, () =>
							h('div', {
								style: {
									'max-width': '400px',
									'overflow-wrap': 'break-word',
									'word-wrap': 'break-word'
								},
								innerHTML: content
							})
						)
				}
			)
		)
	}
	if (!oFragment) {
		oFragment = document?.createDocumentFragment()
	}
	el.addEventListener('mouseenter', el.PopoverEllipsisObj.mouseenter, { signal: controller.signal })
	el.addEventListener('mouseleave', el.PopoverEllipsisObj.mouseleave, { signal: controller.signal })
}
export const vEllipsis: any = {
	mounted(el: any, binding: any) {
		handleFun(el, binding)
	},
	beforeUnmount(el: any) {
		el.PopoverEllipsisObj?.mouseleave?.()
		el.removeEventListener('mouseenter', el.PopoverEllipsisObj?.mouseenter)
		el.removeEventListener('mouseleave', el.PopoverEllipsisObj?.mouseleave)
		el.PopoverEllipsisObj?.instance?.manuallyHide()
		el.PopoverEllipsisObj = null
	}
}
