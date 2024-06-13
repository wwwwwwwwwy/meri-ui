/*
 * @Author: Devin
 * @Date: 2022-06-16 17:57:03
 * @LastEditors: chenpeng1 chenpeng1@persagy.com
 * @LastEditTime: 2024-06-13 11:01:45
 */
import { Directive, createApp, ref } from 'vue'
import { getScrollParent } from '../overlay/src/flexible-overlay/utils'
import { useZIndex } from './z-index'
import { isArray, uniqueId } from 'lodash'
import Popover from '../popover/src/Popover'

const isRemoveElement = ref<boolean>(true)
const originParent = ref()

function clearEllipsis(id: string) {
	let box = document.querySelector('#' + id)
	box?.remove()
}
function clearTime(vonde: any) {
	vonde.outTime = 0
	vonde.overTime = 0
	clearTimeout(vonde.outTimer)
	clearTimeout(vonde.overTimer)
}
const EllipsisOverFun: (...arg: any) => any = (e: MouseEvent, el: HTMLElement, binding: any, vonde: any) => {
	clearEllipsis(vonde.ellipsisId)
	clearTime(vonde)

	isRemoveElement.value = true
	// 获取鼠标进入元素的时间
	vonde.overTime = new Date().getTime()
	vonde.overTimer = setTimeout(() => {
		if (document.querySelector('#' + vonde.ellipsisId)) {
			document.querySelector('#' + vonde.ellipsisId)?.remove()
		}
		const Ellipsis: HTMLDivElement = document.createElement('div')

		Ellipsis.classList.add('ellipsis-title')
		if (binding.value?.class) {
			if (isArray(binding.value?.class)) {
				binding.value?.class.forEach((item: string) => {
					Ellipsis.classList.add(item)
				})
			} else {
				Ellipsis.classList.add(binding.value?.class)
			}
		}
		if (binding.value?.theme) {
			Ellipsis.classList.add(binding.value?.theme)
		}
		Ellipsis.id = vonde.ellipsisId
		// 暂时固定最大宽度420px(有提相关还原度需求)
		if (el.scrollWidth === 0) {
			return
		}

		// 设置元素位置
		// 根据鼠标移入位置判断浮层位于左侧还是右侧，避免遮挡
		if (window.innerWidth - e.clientX < 400) {
			Ellipsis.style.right = `${window.innerWidth - e.clientX}px`
		} else {
			Ellipsis.style.left = `${e.clientX + 20}px`
		}
		// 根据鼠标移入位置判断浮层位于上方还是下方，避免遮挡
		if (window.innerHeight - e.clientY < 600) {
			Ellipsis.style.bottom = `${window.innerHeight - e.clientY}px`
		} else {
			Ellipsis.style.top = `${e.clientY}px`
		}
		// 设置元素内容
		Ellipsis.style['z-index'] = useZIndex().nextZIndex()
		Ellipsis.innerHTML = binding.value?.title || el.innerHTML
		if (binding.value?.enterable == undefined || binding.value?.enterable) {
			Ellipsis.addEventListener('mouseover', () => {
				isRemoveElement.value = false
			})
			Ellipsis.addEventListener('mouseout', () => {
				Ellipsis.remove()
			})
		}
		// 滚动时清除元素
		bindScrollEvent(el, vonde.ellipsisId)
		document.querySelector('body')?.append(Ellipsis)
		clearTime(vonde)
	}, binding.value?.time || 300)
}
const EllipsisOutFun: (...arg: any) => any = (e: MouseEvent, binding, vonde) => {
	// 获取离开元素的时间
	vonde.outTime = new Date().getTime()

	if (vonde.outTime - vonde.overTime < 300) {
		clearTime(binding)
	} else {
		vonde.outTimer = setTimeout(() => {
			if (isRemoveElement.value) {
				clearEllipsis(vonde.ellipsisId)
				clearTime(binding)
			}
		}, binding.value?.time || 300)
	}
}
// 当滚动事件触发后移除元素
function onScrollEvent(id: string) {
	clearEllipsis(id)
}
// 获取绑定元素的父级元素的滚动事件
function bindScrollEvent(e: HTMLElement, id: string) {
	originParent.value = getScrollParent(e)
	originParent.value.addEventListener('scroll', () => onScrollEvent(id))
}
const mouseover = (e: MouseEvent, el: HTMLDivElement, binding: any, vonde: any ) => {
	let isExceed = el.scrollWidth > el.offsetWidth
	if (!binding.value?.y) {
		isExceed = el.scrollWidth > el.offsetWidth || el.scrollHeight > el.offsetHeight
	}
	if (isExceed) {
		EllipsisOverFun(e, el, binding, vonde)
	}
}
const mouseout = (e: MouseEvent, el: HTMLDivElement, binding: any, vonde: any) => {
	let isExceed = el.scrollWidth > el.offsetWidth
	if (!binding.value?.y) {
		isExceed = el.scrollWidth > el.offsetWidth || el.scrollHeight > el.offsetHeight
	}
	if (isExceed) {
		EllipsisOutFun(e, binding, vonde)
	}
}
export const vEllipsis: Directive = {
	beforeMount(el, binding: any, vonde: any) {
		vonde.ellipsisId = vonde.ellipsisId || uniqueId('ellipsis-tips-')
		vonde.outTime = 0
		vonde.overTime = 0
		vonde.overTimer = undefined
		vonde.outTimer = undefined
		console.log(vonde)
		el.setAttribute('ellipsis-id', vonde.ellipsisId)
	},
	mounted(el, binding, vonde) {
		if (binding.value?.disabled) return
		el.addEventListener('mouseover', (e: MouseEvent) => {
			mouseover(e, el, binding, vonde)
		})
		el.addEventListener('mouseout', (e: MouseEvent) => {
			mouseout(e, el, binding, vonde)

		})
	},
	updated(el, binding: any, vonde: any) {
		vonde.ellipsisId = el.getAttribute('ellipsis-id') || uniqueId('ellipsis-tips-')
		vonde.outTime = 0
		vonde.overTime = 0
		vonde.overTimer = undefined
		vonde.outTimer = undefined
		if (binding.value?.disabled) return
		clearEllipsis(vonde.id)
		el.addEventListener('mouseover', (e: MouseEvent) => mouseover(e, el, binding, vonde))
	}
}
