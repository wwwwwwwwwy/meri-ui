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
		default: 10
	},
	// 选中的值
	modelValue: {
		type: String as PropType<string>,
		default: null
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
		let isItem = props.data.length >= props.itemNum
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
				isItem = props.data.length >= props.itemNum
			},
			{ deep: true }
		)
		// popver组件内容插槽
		const popverSlot = {
			content: () => {
				const { data, nameKey } = props
				let dataCopy = JSON.parse(JSON.stringify(data))
				dataCopy.shift()
				dataCopy.pop()
				return (
					<m-scrollbar height="324px">
						<div class="m-breadcrumb-item__trigger-box">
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

			const { separator, data, nameKey, separatorIcon } = props

			const CurrenIcon = components[separatorIcon]

			const scp = separatorIcon ? <CurrenIcon /> : <span class="m-breadcrumb-item__separator">{separator}</span>

			if (isItem) {
				let dataCopy = JSON.parse(JSON.stringify(data))
				let before: any = dataCopy.shift()
				let after: any = dataCopy.pop()
				tsx = (
					<ul>
						<li
							onClick={change.bind(this, before, 0)}
							class="m-breadcrumb-item m-breadcrumb-item__clickable"
						>
							<span
								style={before.style}
								class={['m-breadcrumb-item__link']}
								v-ellipsis={{ theme: 'dark' }}
							>
								{before[nameKey]}
							</span>
							{scp}
						</li>
						<MPopover
							placement="bottom-start"
							popover-class="breadcrumb-popver"
							trigger="click"
							show-arrow={false}
							v-slots={popverSlot}
							append-to=".m-breadcrumb"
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
						{data.map((item: any, index: number) => {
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
