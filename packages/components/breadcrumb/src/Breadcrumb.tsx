/**
 * @Description:  Breadcrumb 组件
 * @author: 邓红军
 * @date: 2022/6/15
 * @fileName: Breadcrumb
 */

import { defineComponent, h, ref, PropType, CSSProperties, watch, nextTick, Ref } from 'vue'
import { onClickOutside } from '@vueuse/core'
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
		return (
			<nav class="m-breadcrumb" aria-labm="Breadcrumb">
				{this.renderUI()}
			</nav>
		)
	},
	setup(props: any, { emit }) {
		const triggerRef: any = ref(null)
		const popoverRef = ref<HTMLElement>()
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
		// 监听绑定值的变化
		watch(
			() => props.data,
			(newValue: any, oldValue: any) => {
				isItem = props.data.length > props.itemNum
			},
			{ deep: true }
		)
		// popver组件内容插槽
		const popverSlot = {
			content: () => {
				let { data, nameKey, itemNum, popWidth } = props
				itemNum = 1 > itemNum ? 1 : itemNum
				let dataCopy = JSON.parse(JSON.stringify(data))
				dataCopy.pop()
				dataCopy.splice(0, data.length - (data.length - itemNum) - 1)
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

			let { separator, data, nameKey, separatorIcon, itemNum, nameWidth } = props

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
			if (isItem) {
				itemNum = 1 > itemNum ? 1 : itemNum
				let after: any = dataCopy.pop()
				let beforeList: any = dataCopy.splice(0, data.length - (data.length - itemNum) - 1)
				tsx = (
					<ul>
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
							<span style={after.style} class="m-breadcrumb-item__link" v-ellipsis={{ theme: 'dark' }}>
								{after[nameKey]}
							</span>
							{scp}
						</li>
					</ul>
				)
			} else {
				tsx = (
					<ul>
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
				)
			}
			return tsx
		}
		return {
			change,
			trigger,
			isItem,
			triggerRef,
			renderUI
		}
	}
})
