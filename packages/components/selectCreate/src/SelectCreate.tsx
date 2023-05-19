import { defineComponent, computed, ref, nextTick, inject, h, withModifiers, Fragment } from 'vue'
import { FormItemContextKey } from '../../utils/injectionKey'
import { selectCreateProps, ListItem } from './SelectCreateTypes'
import Popover from '../../popover'
import Scrollbar from '../../scrollbar'
import { IconMeriComponentClose, IconMeriComponentCancel } from 'meri-icon'
import Draggable from 'vuedraggable'
import { withEventModifiers } from '../../utils/withEventModifiers'

export default defineComponent({
	name: 'SelectCreate',
	props: selectCreateProps,
	emits: ['update:modelValue', 'update:searchValue', 'clear', 'input', 'change', 'moveEnd', 'show', 'hide'],
	setup(props, { emit, slots }) {
		const FormItemContext = inject(FormItemContextKey)
		const modelValue = computed({
			get() {
				return props.modelValue || []
			},
			set(val) {
				emit('update:modelValue', val)
				return val
			}
		})
		const tabActive = ref(props.tabDataAndOptions?.[0]?.id || '')
		const options = computed({
			get() {
				if (props.optionTypeTab) {
					return props.tabDataAndOptions?.find(item => item.id === tabActive.value)?.options || []
				}
				return props.options
			},
			set(val) {
				return val
			}
		})
		const search = ref('')
		const searchValue = computed({
			get() {
				if (typeof props.searchValue !== 'undefined') {
					return props.searchValue
				}
				return search.value
			},
			set(val) {
				if (typeof props.searchValue !== 'undefined') {
					emit('update:searchValue', val)
					return val
				}
				search.value = val
				return val
			}
		})
		const hasSearchOptions = computed(
			() =>
				options.value.filter((item: { name: string | string[] }) => item.name.includes(searchValue.value))
					.length > 0
		)
		const active = ref(false)
		const isOpen = ref(false)
		const origin = ref()
		const hasValue = computed(() => modelValue.value?.length > 0)
		const openPopoverFun = () => {
			active.value = true
			isOpen.value = true
			window.addEventListener('click', closePopover, true)
			emit('show')
		}
		const hidePopoverFun = () => {
			window.removeEventListener('click', closePopover, true)
			active.value = false
			searchValue.value = ''
			emit('hide')
		}

		const isActive = computed(() => (id: any) => {
			let flag = false
			modelValue.value.forEach(item => {
				if (item.id === id) {
					flag = true
				}
			})
			return flag
		})
		const addTagFun = (data: ListItem) => {
			modelValue.value?.push(data)
			updateModelValue()
			changeModelValue()
		}
		const createTagFun = () => {
			if (searchValue.value) {
				modelValue.value?.push({ id: searchValue.value, name: searchValue.value, type: 'enter' })
				searchValue.value = ''
				updateModelValue()
				changeModelValue()
			}
		}
		const deleteTagFun = () => {
			if (!searchValue.value && modelValue.value.length > 0) {
				modelValue.value.pop()
				updateModelValue()
				changeModelValue()
			}
		}
		const moveEndTag = (evt: any, originalEvent: any) => {
			emit('moveEnd', evt, originalEvent)
			console.log(modelValue.value)
			updateModelValue()
			changeModelValue()
		}
		const inputSearchFun = (e: any) => {
			searchValue.value = e.target.value
			emit('input', e)
		}
		const deleteOneFun = (index: number) => {
			modelValue.value?.splice(index, 1)
			updateModelValue()
			changeModelValue()
		}
		const clearFun = () => {
			searchValue.value = ''
			modelValue.value = []
			emit('clear')
			validate()
		}
		const closePopover = (e: any) => {
			const popover = document.querySelector('.tag-select-popover')
			if (!origin.value?.targetDomElement?.contains(e.target) && !popover?.contains(e.target) && active.value) {
				isOpen.value = false
			}
		}
		const updateModelValue = () => {
			emit('update:modelValue', modelValue.value)
		}
		const changeModelValue = () => {
			emit(
				'change',
				modelValue.value,
				modelValue.value.map(item => item.id)
			)
			validate()
		}
		const validate = () => {
			nextTick(() => {
				FormItemContext?.validate('change')
			})
		}
		defineExpose({ openPopoverFun })
		const draggable = () => {
			const classDraggable = {
				'tag-select': true,
				clearable: props.clearable,
				active: active,
				disabled: props.disabled
			}
			return (
				<Draggable
					ref={origin.value}
					list={modelValue.value}
					class={classDraggable}
					style={{ width: props.width }}
					onClick={() => (isOpen.value = true)}
					onEnd={() => moveEndTag}
					{...withEventModifiers(
						{
							onKeyup: () => createTagFun
						},
						['enter']
					)}
					{...withEventModifiers(
						{
							onKeyup: () => deleteTagFun
						},
						['delete']
					)}
				>
					{{
						item: (data: { element: { name: any }; index: number }) => (
							<div class="tag-select_tag-box">
								<div v-ellipsis class="tag-box-text m-ellipsis">
									{data.element.name}
								</div>
								<div
									class="tag-box-colse"
									onClick={withModifiers(() => {
										deleteOneFun(data.index)
									}, ['stop'])}
								>
									<IconMeriComponentClose />
								</div>
							</div>
						),
						footer: () => (
							<Fragment>
								<div class="tag-select_input">
									<input
										value={searchValue.value}
										placeholder={modelValue.value.length > 0 ? '' : props.placeholder}
										onInput={() => inputSearchFun}
									></input>
									{props.clearable && hasValue.value ? (
										<div
											class="tag-select_clear"
											onClick={withModifiers(() => {
												clearFun
											}, ['stop'])}
										>
											<IconMeriComponentCancel />
										</div>
									) : null}
								</div>
							</Fragment>
						)
					}}
				</Draggable>
			)
		}
		const content = () => {}
		return () => (
			<Popover
				{...props.popoverAttrs}
				trigger="manually"
				isOpen={isOpen.value}
				class="tag-select-popover"
				onShow={() => openPopoverFun}
				onHide={() => hidePopoverFun}
			>
				{{
					default: () => draggable(),
					content: () =>
						slots.options?.(options.value) || (
							<Fragment>
								{props.optionTypeTab ? (
									<m-tabs v-model={tabActive} data={props.tabDataAndOptions} {...props.tabAttrs} />
								) : null}
								{hasSearchOptions.value ? (
									<Scrollbar
										content-max-height={`calc(${props.maxHeight} - ${
											props.optionTypeTab ? 57 : 16
										}px)`}
									>
										<div class="tag-select_options">
											{options.value.map(item => {
												if (item.name.includes(searchValue.value)) {
													return (
														<div
															v-ellipsis
															class={[
																'opiton-item',
																'm-ellipsis',
																isActive.value(item.id) ? 'opiton-item-active' : ''
															]}
															onClick={() => addTagFun(item)}
														>
															{item.name}
														</div>
													)
												}
												return ''
											})}
										</div>
									</Scrollbar>
								) : slots.empty?.() ? (
									<div class="empty-box">暂无内容</div>
								) : (
									''
								)}
							</Fragment>
						)
				}}
			</Popover>
		)
	}
})
