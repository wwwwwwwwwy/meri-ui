/*
 * @Author: Devin
 * @Date: 2022-06-16 17:57:03
 * @LastEditors: chenpeng1 chenpeng1@persagy.com
 * @LastEditTime: 2024-06-13 15:35:26
 */
import { Directive, Ref, createApp, h, nextTick, ref } from 'vue'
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
	let enterTimer = ref(0)
	let levelTimer = ref(0)
	let oFragment: DocumentFragment
	const options = binding.value || {}
	let app: any = null
	function clear() {
		el.PopoverEllipsisObj.instance = null
		app?.unmount()
		app = null
	}
	function createAppFun() {
		return createApp(
			h(
				Popover,
				{
					virtualTriggering: true,
					virtualRef: el,
					content: binding.value?.title || el.innerHTML,
					showArrow: false,
					theme: 'darkTransparent',
					trigger: 'manually',
					isOpen: ref(false),
					autoUpdatePosition: false,
					...options,
					class: ['ellipsis-popover', ...(options.class || [])],
					onMouseEnter: () => {
						if (options?.enterable == undefined || options?.enterable) {
							clearTimeout(levelTimer.value)
						}
					},
					onMouseLeave: () => {
						el.PopoverEllipsisObj.instance?.manuallyHide()
						clear()
					}
				},
				{
					content: () =>
						h(
							Scrollbar,
							{ class: 'ellipsis-popover-scrollbar', 'max-height': '420px' },
							h('div', { style: { 'max-width': '400px' } }, binding.value?.title || el.innerHTML)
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
			clearTimeout(levelTimer.value)
			if (el.getAttribute('ellipsis-disabled') === 'true') return
			if (hasEllipsis()) {
				enterTimer.value = window.setTimeout(() => {
					app = createAppFun()
					el.PopoverEllipsisObj.instance = app.mount(oFragment as any)
					document.body.appendChild(oFragment)
					el.PopoverEllipsisObj.instance?.manuallyOpen()
					clearTimeout(enterTimer.value)
				}, binding.value?.time || 400)
			}
		},
		{ signal: controller.signal }
	)
	el.addEventListener(
		'mouseleave',
		() => {
			clearTimeout(enterTimer.value)
			clearTimeout(levelTimer.value)
			if (hasEllipsis()) {
				levelTimer.value = window.setTimeout(() => {
					console.log(11111)
					el.PopoverEllipsisObj.instance?.manuallyHide()
					clearTimeout(levelTimer.value)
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
}
