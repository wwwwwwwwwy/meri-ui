/*
 * @Author: Devin
 * @Date: 2022-06-16 17:57:03
 * @LastEditors: chenpeng1 chenpeng1@persagy.com
 * @LastEditTime: 2024-12-26 16:30:09
 */
import { createApp, h, nextTick, ref } from 'vue'
import Popover from '../popover/src/Popover'
import Scrollbar from '../scrollbar/src/scrollbar'
import { uniqueId } from 'lodash'
let controller = new AbortController()
const handleFun = (el: any, binding: any) => {
	const createObj = () => ({
		id: uniqueId('PopoverEllipsisObj-'),
		instance: null
	})
	el.PopoverEllipsisObj = createObj()
	let enterTimer = 0
	let levelTimer = 0
	let oFragment: DocumentFragment
	const options = binding.value || {}
	let app: any = null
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
					isOpen: ref(false),
					autoUpdatePosition: false,
					appdenTo: 'body',
					...options,
					class: ['ellipsis-popover', ...(options.class || [])],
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
	function hasEllipsis() {
		let isExceed = el.scrollWidth > el.offsetWidth
		if (!binding.value?.y) {
			isExceed = el.scrollWidth > el.offsetWidth || el.scrollHeight > el.offsetHeight
		}
		return isExceed
	}
	oFragment = document.createDocumentFragment()
	el.addEventListener(
		'mouseenter',
		() => {
			clearTimeout(levelTimer)
			if (el.getAttribute('ellipsis-disabled') === 'true') return
			if (hasEllipsis()) {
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
		{ signal: controller.signal }
	)
	el.addEventListener(
		'mouseleave',
		() => {
			clearTimeout(enterTimer)
			clearTimeout(levelTimer)
			if (hasEllipsis()) {
				levelTimer = window.setTimeout(() => {
					el.PopoverEllipsisObj?.instance?.manuallyHide()
					clearTimeout(levelTimer)
					nextTick(() => {
						clear()
					})
				}, binding.value?.time || 400)
			}
		},
		{ signal: controller.signal }
	)
}
export const vEllipsis: any = {
	mounted(el: any, binding: any) {
		handleFun(el, binding)
	},
	beforeUnmount(el: any) {
		el.PopoverEllipsisObj?.instance?.manuallyHide()
		el.PopoverEllipsisObj = null
		el.removeEventListener('mouseenter', null)
		el.removeEventListener('mouseleave', null)
	}
}
