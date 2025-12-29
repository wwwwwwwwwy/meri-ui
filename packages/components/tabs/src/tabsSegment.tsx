/**
 * @Description:
 * @author: 邓红军
 * @date: 2022/7/4
 * @fileName: Tabs
 */
import { defineComponent, h, nextTick, computed, ref, watch, inject, CSSProperties } from 'vue'
import { useCurrentElement, useResizeObserver } from '@vueuse/core'
import { IconMeriComponentArrowLeft, IconMeriComponentArrowRight } from 'meri-icon'
import { tabsProps } from './tabsProps'
import * as components from 'meri-icon'
import Trigger from './trigger'
import { Item } from '../../utils/types'

export default defineComponent({
	name: 'tabsSegment',
	props: tabsProps,
	emits: ['update:modelValue', 'change'],

	setup(props, { slots, attrs, emit, expose }) {
		// 当前组件
		const el = useCurrentElement()

		// valueId
		const valueId: any = inject('valueId')

		// 是否显示触发器
		const visibleTrigger = ref(false)

		// 当前点击的tab
		const currentTabId = ref<any>('')

		// bar样式
		const barStyle = ref<any>({ '--bar-transform': 'translateX(0)', '--bar-width': '0', '--bar-padding': '0 2px' })

		// 计算tabs的class
		const tabsAttr = computed(() => {
			const style: CSSProperties = {}

			if (props.backgroundColor) {
				style.backgroundColor = props.backgroundColor
			}

			return {
				class: [
					'm-tabs',
					`m-tabs-${props.type}`,
					`m-tabs-${props.type}--${props.size}`,
					visibleTrigger.value ? `visible-trigger` : ''
				],
				style: {
					...barStyle.value,
					...props.style,
					...style
				}
			}
		})

		// 设置 bar 样式
		const setBarStyle = () => {
			const active: HTMLElement = el.value.querySelector('.m-tabs-item--active') as HTMLElement
			if (!active) {
				return
			}
			const index = Number(active.getAttribute('data-index'))

			const activeRect = active.getBoundingClientRect()

			const listDom = el.value.querySelector('.m-tabs-list') as HTMLElement

			const listRect = listDom.getBoundingClientRect()

			let x = 0

			barStyle.value['--bar-width'] = `${active.clientWidth}px`
			x = Math.ceil(activeRect.left - listRect.left) + navScrollConfig.value.translateX
			barStyle.value['--bar-transform'] = `translateX(${x}px)`

			if (index === 0) {
				barStyle.value['--bar-padding'] = '0  2px 0  0'
			}

			if (index == props.data.length - 1) {
				barStyle.value['--bar-padding'] = '0  0 0  2px'
			}
		}

		// item点击事件
		const itemClick = (item: any, e: any) => {
			if (item.disabled || currentTabId.value === item.id) return
			currentTabId.value = item.id
			emit('change', item)
		}

		// 计算item的属性
		const itemAttr = (item: any, index: number) => {
			const attr: any = {
				class: ['m-tabs-item', item.class],
				'data-index': index,
				onClick: (e: any) => itemClick(item, e),
				style: {
					width: null
				}
			}

			// 是否激活
			if (valueId.value === item?.id) {
				attr.class.push('m-tabs-item--active')
			}

			// 是否禁用
			if (item.disabled) {
				attr.class.push('m-tabs-item--disabled')
			}

			// 是否自定义宽度
			if (props.itemWidth !== 'auto') {
				attr.style.width = (props.itemWidth + 'px') as any
			}

			return attr
		}
		// 计算文本是否要溢出隐藏
		const textAttr = (item: any) => {
			const attr: any = {
				style: {}
			}
			// 是否自定义宽度
			if (props.itemWidth !== 'auto') {
				attr.style.overflow = 'hidden'
				attr.style.textOverflow = 'ellipsis'
				attr.style.whiteSpace = 'nowrap'
			}

			return attr
		}
		// nav一些信息
		const navScrollConfig = ref<any>({
			width: 0,
			translateX: 0
		})
		// 滚动区域的可视宽度
		const navScrollRealWidth = ref<any>(0)
		// 滚动的页数
		const initScrollCeil = ref<any>(0)

		//  检查是否需要显示触发器 是否溢出
		const overflowScroll = () => {
			// 元素是否溢出
			const navScroll: HTMLElement = el.value.querySelector('.m-tabs-scroll') as HTMLElement
			const realWidthDom = el.value.querySelector('.m-tabs-list') as HTMLElement
			const tabBodyDom = el.value.querySelector('.m-tabs-body') as HTMLElement
			const isOverflow = (e: HTMLElement) => {
				navScrollConfig.value.width = realWidthDom.scrollWidth
				navScrollRealWidth.value = navScroll.offsetWidth
				return realWidthDom.scrollWidth > e.clientWidth && realWidthDom.scrollWidth > tabBodyDom.offsetWidth
			}

			// 监听元素变化
			useResizeObserver(navScroll, entries => {
				isOverflow(navScroll) ? (visibleTrigger.value = true) : (visibleTrigger.value = false)
				setBarStyle()
				if (props.scrollPosition === 'start') {
					iconClick('left')
				} else if (props.scrollPosition === 'end') {
					iconClick('right')
				}
			})
		}

		const iconClick = (type: string) => {
			// 滚动可视区占整体的份数
			const ceilNum = Math.ceil(navScrollConfig.value.width / navScrollRealWidth.value)
			// 可滚动的总长度
			const diffVal = navScrollConfig.value.width - navScrollRealWidth.value
			if (type === 'right') {
				initScrollCeil.value++
				initScrollCeil.value = initScrollCeil.value >= ceilNum ? ceilNum : initScrollCeil.value
			} else {
				initScrollCeil.value--
				initScrollCeil.value = 0 >= initScrollCeil.value ? 0 : initScrollCeil.value
			}
			const scrollX =
				initScrollCeil.value * navScrollRealWidth.value > diffVal
					? -diffVal
					: -initScrollCeil.value * navScrollRealWidth.value
			navScrollConfig.value.translateX = scrollX
			setBarStyle()
		}

		const scrollTo = (item: Item) => {
			nextTick(() => {
				const index = props.data.findIndex(info => info.id === item.id)
				const active = el.value.querySelector(`[data-index="${index}"]`) as HTMLElement
				if (!active) return
				let left = active.offsetLeft
				left = Math.min(left, navScrollConfig.value.width - navScrollRealWidth.value)
				if (isElementInViewport(item)) {
					return
				}
				navScrollConfig.value.translateX = left * -1
			})
		}
		// 判断当前的元素是否完全在可视区域内
		const isElementInViewport = (item: Item) => {
			const index = props.data.findIndex(info => info.id === item.id)
			const active = el.value.querySelector(`[data-index="${index}"]`) as HTMLElement
			if (!active) return false

			const elementOffsetLeft = active.offsetLeft
			const elementWidth = active.offsetWidth
			const currentTranslateX = navScrollConfig.value.translateX
			const containerVisibleWidth = navScrollRealWidth.value

			// 判断元素是否至少部分在视口内
			const isFullyVisible =
				elementOffsetLeft >= Math.abs(currentTranslateX) && // 元素左边界在可视区域左侧内
				elementOffsetLeft + elementWidth <= Math.abs(currentTranslateX) + containerVisibleWidth // 元素右边界在可视区域右侧内

			return isFullyVisible
		}
		const click = (item: Item) => {
			if (item.disabled) return

			scrollTo(item)
			// 触发相关点击事件
			itemClick(item, null)
		}

		// 监听值变化
		watch(
			() => valueId.value,
			async cb => {
				currentTabId.value = valueId.value
				await nextTick()
				setBarStyle()
			}
		)

		watch(
			() => props.data,
			async cb => {
				overflowScroll()
				setBarStyle()
			}
		)

		// next
		void nextTick(() => {
			overflowScroll()
			setBarStyle()
			scrollTo({ id: valueId.value, name: '' })
		})
		expose({ setBarStyle })
		return () => {
			// 获取插槽
			const getRenderSlot = (item: any) => {
				if (item?.renderSlot?.component) {
					return (
						<div class="m-tabs-slot" style={item?.renderSlot?.style}>
							{item?.renderSlot?.component}
						</div>
					)
				}

				if (item?.renderSlot?.html) {
					return (
						<div
							class="m-tabs-slot"
							style={item?.renderSlot?.style}
							innerHTML={item?.renderSlot?.html}
						></div>
					)
				}

				return null
			}
			// 获取前置插槽
			const getRenderPreSlot = (item: any) => {
				if (item?.renderPreSlot?.iconName) {
					const CurrenIcon = components[item?.renderPreSlot?.iconName]
					let iconColor = item?.renderPreSlot.iconColor || ''
					return (
						<CurrenIcon
							style={item?.renderPreSlot?.style}
							class="m-tabs-pre-slot"
							size={item?.renderPreSlot.iconSize || 16}
							color={valueId.value === item?.id ? `var(--blue-500)` : iconColor}
						></CurrenIcon>
					)
				}

				if (item?.renderPreSlot?.html) {
					return (
						<div
							class="m-tabs-pre-slot"
							style={item?.renderPreSlot?.style}
							innerHTML={item?.renderPreSlot?.html}
						></div>
					)
				}

				if (item?.renderPreSlot?.component) {
					return (
						<div class="m-tabs-pre-slot" style={item?.renderPreSlot?.style}>
							{item?.renderPreSlot?.component}
						</div>
					)
				}
				return null
			}
			return (
				<div {...tabsAttr.value}>
					<div class="m-tabs-body">
						<div class="m-tabs-scroll">
							<ul
								class="m-tabs-list"
								style={`transform: translateX(${navScrollConfig.value.translateX}px)`}
							>
								{props.data.map((item: any, index: number) => {
									return (
										<li {...itemAttr(item, index)} onClick={() => click(item)}>
											{getRenderPreSlot(item)}
											{slots[item.slotName]?.({ item, index }) || (
												<span {...textAttr(item)} class="m-tabs-name">
													{item.name}
												</span>
											)}
											{getRenderSlot(item)}
										</li>
									)
								})}
							</ul>
						</div>
						<div class="m-tabs-bar"></div>
						{visibleTrigger.value ? <Trigger data={props.data} onClick={click} /> : ''}
					</div>
				</div>
			)
		}
	}
})
