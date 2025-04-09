/**
 * @Description:  Breadcrumb 组件
 * @author: 邓红军
 * @date: 2022/6/15
 * @fileName: Breadcrumb
 */

import { defineComponent, h, ref, PropType, CSSProperties, watch, nextTick, Ref, onMounted, onBeforeUnmount } from 'vue'
import { onClickOutside, useCurrentElement, useResizeObserver } from '@vueuse/core'
import * as components from 'meri-icon'
import 'meri-icon/lib/style.css'
import MPopover from '../../popover'
import MScrollbar from '../../scrollbar'

const breadcrumbProps = {
	separator: {
		type: String,
		default: '>'
	},
	separatorIcon: {
		type: String,
		default: ''
	},
	data: {
		type: Array as PropType<
			{
				name: string
				url: string
				style?: CSSProperties
			}[]
		>,
		default: () => []
	},
	nameKey: {
		type: String,
		default: 'name'
	},
	itemNum: {
		type: Number,
		default: 100
	},
	// 选中的值
	modelValue: {
		type: String as PropType<string>,
		default: null
	},
	// 面包屑单个宽度
	nameWidth: {
		type: Number,
		default: 100
	},
	// 下拉弹出框宽度
	popWidth: {
		type: Number,
		default: 0
	},
	// 面包屑宽度自适应
	widthAuto: {
		type: Boolean,
		default: false
	}
}

export default defineComponent({
	name: 'Breadcrumb',
	props: breadcrumbProps,
	emits: ['update:modelValue', 'change'],
	components: {
		MPopover,
		MScrollbar
	},
	render() {
		return this.renderUI()
	},
	setup(props: any, { emit }) {
		const triggerRef: any = ref(null)
		const mbreadWidth: any = ref(null)
		const popoverRef = ref<HTMLElement>()
		// 当前组件
		const breadEl = useCurrentElement()
		// 是否宽度自适应
		const isWidthAuto = props.widthAuto
		// 宽度自适应要隐藏对应参数
		let isHideParams = ref({
			isHide: false,
			beforeShowNum: 0
		})
		const breadOutBoxWidth = ref(0)
		let observerDom: ResizeObserver | null = null

		// 是否需要省略面包屑
		let isItem = props.data.length > props.itemNum
		//回调事件
		const change = (item: any, index: number, el: any) => {
			const triggerItem = el.target.classList.contains('trigger-item')

			if (triggerItem) {
				triggerRef.value.classList.remove('active')
			}

			emit('change', item, index)
			popoverRef.value?.manuallyHide()
		}

		// 打开关闭
		const trigger = (el: any) => {
			el.target.parentNode.classList.toggle('active')
		}

		//关闭 dropdown
		onClickOutside(triggerRef, (event: any) => {
			triggerRef.value.classList.remove('active')
		})
		//  检查是否需要显示触发器 是否溢出
		const overflowScroll = () => {
			let { widthAuto } = props
			if (!widthAuto) {
				return
			}
			const breadBox: HTMLElement = breadEl.value?.querySelector('.m-breadcrumb-ul') as HTMLElement
			const breadOutBox: HTMLElement = breadEl.value.querySelector('.m-breadcrumb-out') as HTMLElement
			const breadBoxWidth = breadBox?.scrollWidth || 0
			breadOutBoxWidth.value = breadOutBox?.offsetWidth || 0
			// 元素是否溢出
			isHideParams.value.isHide = breadBoxWidth > breadOutBoxWidth.value
			if (isHideParams.value.isHide) {
				const itemList = breadBox.childNodes
				// 最后一个和...宽度
				const widthAfter = Number(itemList[itemList.length - 2]?.offsetWidth) + 49.69
				let beforeWidth = 0

				for (let index = 1; index < itemList.length - 1; index++) {
					beforeWidth += itemList[index]?.offsetWidth
					if (beforeWidth + widthAfter >= breadOutBoxWidth.value) {
						isHideParams.value.beforeShowNum = index
						break
					}
				}
				renderUI()
			}
		}
		onMounted(() => {
			// observer()
			nextTick(() => {
				observerDom = new ResizeObserver((entries: any) => {
					if (props.widthAuto) {
						for (const entry of entries) {
							const { width, height } = entry.contentRect
							if (width.toFixed(0) !== mbreadWidth.value) {
								if (mbreadWidth.value !== null) {
									isHideParams.value.isHide = false
									renderUI()
									nextTick(() => {
										overflowScroll()
									})
								}
								mbreadWidth.value = width.toFixed(0)
							}
						}
					}
				})
				observerDom?.observe(breadEl.value?.querySelector('.m-breadcrumb-out') as HTMLElement)
			})
		})
		onBeforeUnmount(() => {
			observerDom?.disconnect()
		})
		// 监听绑定值的变化
		watch(
			() => props.data,
			(newValue: any, oldValue: any) => {
				isItem = props.data.length > props.itemNum
				overflowScroll()
			},
			{ deep: true }
		)
		// 监听绑定值的变化
		watch(
			() => breadOutBoxWidth.value,
			(newValue: any, oldValue: any) => {
				overflowScroll()
			}
		)
		// next
		void nextTick(() => {
			overflowScroll()
		})
		// popver组件内容插槽
		const popverSlot = {
			content: () => {
				let { data, nameKey, itemNum, popWidth, widthAuto } = props
				itemNum = 1 > itemNum ? 1 : itemNum
				let dataCopy = JSON.parse(JSON.stringify(data))
				dataCopy.pop()
				dataCopy.splice(
					0,
					widthAuto && isHideParams.value.isHide ? isHideParams.value.beforeShowNum - 1 : itemNum - 1
				)
				return (
					<m-scrollbar max-height="324px">
						<div
							class="m-breadcrumb-item__trigger-box"
							style={{ maxWidth: popWidth ? popWidth + 'px' : '680px' }}
						>
							{dataCopy?.map((item: any, index: number) => (
								<span
									style={item.style}
									onClick={change.bind(this, item, index + 1)}
									class="trigger-item m-breadcrumb-item__clickable "
									v-ellipsis={{ theme: 'dark' }}
								>
									{item[nameKey]}
								</span>
							))}
						</div>
					</m-scrollbar>
				)
			}
		}
		const renderUI = () => {
			let tsx: any = null

			let { separator, data, nameKey, separatorIcon, itemNum, nameWidth, widthAuto } = props

			const CurrenIcon = components[separatorIcon]

			const scp = separatorIcon ? <CurrenIcon /> : <span class="m-breadcrumb-item__separator">{separator}</span>
			// 赋值面包屑最大宽度
			let dataCopy = JSON.parse(JSON.stringify(data))
			dataCopy.map((item: any) => {
				if (item.style) {
					Reflect.set(item.style, 'maxWidth', nameWidth + 'px')
				} else {
					Reflect.set(item, 'style', { maxWidth: nameWidth + 'px' })
				}

				return item
			})
			if ((isItem && !widthAuto) || (widthAuto && isHideParams.value.isHide)) {
				itemNum = 1 > itemNum ? 1 : itemNum
				let after: any = dataCopy.pop()
				let beforeList: any = dataCopy.splice(
					0,
					widthAuto && isHideParams.value.isHide ? isHideParams.value.beforeShowNum - 1 : itemNum - 1
				)
				tsx = (
					<div class="m-breadcrumb-out">
						<ul ref="mBreadcrumbUl" class="m-breadcrumb-ul">
							{beforeList.map((item: any, index: number) => {
								return (
									<li
										onClick={change.bind(this, item, index)}
										class="m-breadcrumb-item m-breadcrumb-item__clickable"
									>
										<span
											style={item.style}
											class="m-breadcrumb-item__link"
											v-ellipsis={{ theme: 'dark' }}
										>
											{item[nameKey]}
										</span>
										{scp}
									</li>
								)
							})}
							<MPopover
								placement="bottom-start"
								popover-class="breadcrumb-popver"
								trigger="click"
								show-arrow={false}
								v-slots={popverSlot}
								ref={popoverRef}
							>
								<li
									ref="triggerRef"
									class="m-breadcrumb-item m-breadcrumb-item__clickable m-breadcrumb-item__trigger"
									onClick={trigger}
								>
									<span class="m-breadcrumb-item__link">...</span>
									{scp}
								</li>
							</MPopover>
							<li class="m-breadcrumb-item">
								<span
									style={after.style}
									class="m-breadcrumb-item__link"
									v-ellipsis={{ theme: 'dark' }}
								>
									{after[nameKey]}
								</span>
								{scp}
							</li>
						</ul>
					</div>
				)
			} else {
				tsx = (
					<div class="m-breadcrumb-out">
						<ul ref="mBreadcrumbUl" class="m-breadcrumb-ul">
							{dataCopy.map((item: any, index: number) => {
								return (
									<li
										onClick={index < data.length - 1 ? change.bind(this, item, index) : () => {}}
										class={[
											'm-breadcrumb-item',
											index < data.length - 1 ? 'm-breadcrumb-item__clickable' : ''
										]}
									>
										<span
											style={item.style}
											class="m-breadcrumb-item__link"
											v-ellipsis={{ theme: 'dark' }}
										>
											{item[nameKey]}
										</span>
										{scp}
									</li>
								)
							})}
						</ul>
					</div>
				)
			}
			return (
				<div class={['m-breadcrumb', isWidthAuto ? 'm-breadcrumb-auto' : '']} aria-labm="Breadcrumb">
					{tsx}
				</div>
			)
		}
		return {
			change,
			trigger,
			isItem,
			triggerRef,
			renderUI,
			isWidthAuto
		}
	}
})
