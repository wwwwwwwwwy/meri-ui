import { defineComponent, h, PropType, computed, Fragment, ref, inject, nextTick } from 'vue'
import Popover from '../../popover/src/Popover.tsx'
import { Item } from '../../utils/types'
import { onClickOutside } from '@vueuse/core'
import MScrollbar from '../../scrollbar'

export default defineComponent({
	name: 'trigger',
	props: {
		data: {
			type: Array as PropType<Item[]>,
			default: () => []
		},
		modelValue: {
			type: String,
			default: ''
		}
	},
	emits: ['click'],
	setup(props, { slots, attrs, emit, expose }) {
		// 触发器
		const triggerRef = ref<any>()
		const isOpen = ref(false)

		const elList = ref<any>()
		const elListScrollbar: any = ref<any>()
		/**
		 * 当前选中的ID
		 */
		const valueId: any = inject('valueId')

		onClickOutside(elList as any, () => {
			isOpen.value = false
		})

		const click = (item: Item) => {
			if (item.disabled) {
				return
			}
			isOpen.value = !isOpen.value

			emit('click', item)
		}
		// 打开悬浮框
		const triggerClick = () => {
			console.log('---props.data', props.data)
			isOpen.value = !isOpen.value
			if (isOpen.value) {
				nextTick(() => {
					// 滚动到选中页签的对应的位置
					if (elListScrollbar.value) {
						const index = props.data.findIndex(item => item.id === valueId.value)
						elListScrollbar.value.setScrollTop(index * 35.59)
					}
				})
			}
		}
		return () => {
			return (
				<div class="m-tabs-trigger" ref={triggerRef}>
					<Popover
						offset={4}
						content="我是提示文字"
						isOpen={isOpen.value}
						show-arrow={false}
						trigger="manually"
						placement="bottom-end"
						appendTo={triggerRef.value}
					>
						{{
							default: () => {
								return (
									<div
										class={[
											'm-tabs-trigger-icon',
											isOpen.value ? 'm-tabs-trigger-icon-active' : ''
										]}
										onClick={() => {
											triggerClick()
										}}
									>
										{/* <div class="m-tabs-trigger-icon-line"></div>
                                <div class="m-tabs-trigger-icon-line"></div>
                                <div class="m-tabs-trigger-icon-line"></div> */}
										<svg
											width="24"
											height="24"
											viewBox="0 0 24 24"
											fill="none"
											xmlns="http://www.w3.org/2000/svg"
										>
											<path
												fill-rule="evenodd"
												clip-rule="evenodd"
												d="M4.7998 7.0651C4.7998 6.69691 5.09828 6.39844 5.46647 6.39844H18.5331C18.9013 6.39844 19.1998 6.69691 19.1998 7.0651V7.33177C19.1998 7.69996 18.9013 7.99844 18.5331 7.99844H5.46647C5.09828 7.99844 4.7998 7.69996 4.7998 7.33177V7.0651Z"
												fill="#1B2129"
											/>
											<path
												fill-rule="evenodd"
												clip-rule="evenodd"
												d="M4.7998 11.8651C4.7998 11.4969 5.09828 11.1984 5.46647 11.1984H18.5331C18.9013 11.1984 19.1998 11.4969 19.1998 11.8651V12.1318C19.1998 12.5 18.9013 12.7984 18.5331 12.7984H5.46647C5.09828 12.7984 4.7998 12.5 4.7998 12.1318V11.8651Z"
												fill="#1B2129"
											/>
											<path
												fill-rule="evenodd"
												clip-rule="evenodd"
												d="M4.7998 16.6651C4.7998 16.2969 5.09828 15.9984 5.46647 15.9984H18.5331C18.9013 15.9984 19.1998 16.2969 19.1998 16.6651V16.9318C19.1998 17.3 18.9013 17.5984 18.5331 17.5984H5.46647C5.09828 17.5984 4.7998 17.3 4.7998 16.9318V16.6651Z"
												fill="#1B2129"
											/>
										</svg>
									</div>
								)
							},
							content: () => {
								return (
									<div ref={elList}>
										<MScrollbar class="m-tabs-trigger-list" ref={elListScrollbar} max-height={232}>
											{props.data.map(item => {
												const classList = ['m-tabs-trigger-list-item']
												if (item.id === valueId.value) {
													classList.push('m-tabs-trigger-list-item-active')
												}
												if (item.disabled) {
													classList.push('m-tabs-trigger-list-item-disabled')
												}
												return (
													<div
														class={classList}
														onClick={() => {
															click(item)
														}}
													>
														{item.name}
													</div>
												)
											})}
										</MScrollbar>
									</div>
								)
							}
						}}
					</Popover>
				</div>
			)
		}
	}
})
