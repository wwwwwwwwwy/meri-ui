import { defineComponent, computed, ref, nextTick, inject, h, withModifiers, Fragment } from 'vue'
import { FormItemContextKey } from '../../utils/injectionKey'
import { selectCreateProps, ListItem } from './SelectCreateTypes'
import Popover from '../../popover'
import Scrollbar from '../../scrollbar'
import { IconMeriComponentClose, IconMeriComponentCancel, IconMeriComponentArrowDown } from 'meri-icon'
import Draggable from 'vuedraggable'
import { withEventModifiers } from '../../utils/withEventModifiers'
import { isNumber, isString, uniqueId } from 'lodash'

export default defineComponent({
	name: 'SelectCreate',
	props: selectCreateProps,
	emits: ['update:modelValue', 'update:searchValue', 'clear', 'input', 'change', 'moveEnd', 'show', 'hide'],
	setup(props, { emit, slots, expose }) {
		const FormItemContext = inject(FormItemContextKey)
		const modelValue = computed({
			get() {
				if (props.multiple) {
					return props.modelValue || []
				}
				return props.modelValue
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
		const clickHandle = () => {
			isOpen.value = true
		}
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
			if (props.multiple) {
				;(modelValue.value as ListItem[]).forEach(item => {
					if (item.id === id) {
						flag = true
					}
				})
			} else {
				if (id === modelValue.value) {
					flag = true
				}
			}
			return flag
		})
		const draggableList = computed(() => {
			if (props.multiple) {
				return modelValue.value
			}
			const option = options.value.find(item => item.id === modelValue.value)
			return modelValue.value ? [option] : []
		})
		const disabledDraggable = computed(() => {
			if (props.multiple) {
				return props.disabledDraggable
			}
			return false
		})
		const addTagFun = (data: ListItem) => {
			if (props.multiple) {
				// 如果可以重复选择的话直接添加进去
				if (props.repeat) {
					;(modelValue.value as ListItem[])?.push(data)
				} else {
					// 找到重复的项进行删除
					const findIndex = (modelValue.value as ListItem[]).findIndex(item => data.id === item.id)
					if (findIndex !== -1) {
						;(modelValue.value as ListItem[])?.splice(findIndex, 1)
					} else {
						;(modelValue.value as ListItem[])?.push(data)
					}
				}
				updateModelValue()
			} else {
				modelValue.value = data.id
			}
			changeModelValue()
		}
		const createTagFun = () => {
			if (searchValue.value) {
				if (props.multiple) {
					;(modelValue.value as ListItem[])?.push({
						id: uniqueId('create') + '-' + searchValue.value,
						name: searchValue.value,
						type: 'create'
					})
				}

				searchValue.value = ''
				updateModelValue()
				changeModelValue()
			}
		}
		const deleteTagFun = () => {
			if (!searchValue.value && modelValue.value.length > 0) {
				;(modelValue.value as ListItem[]).pop()
				updateModelValue()
				changeModelValue()
			}
		}
		const moveEndTag = (evt: any, originalEvent: any) => {
			emit('moveEnd', evt, originalEvent)
			updateModelValue()
			changeModelValue()
		}
		const inputSearchFun = (e: any) => {
			searchValue.value = e.target.value
			emit('input', e)
		}
		const deleteOneFun = (index: number) => {
			;(modelValue.value as ListItem[])?.splice(index, 1)
			updateModelValue()
			changeModelValue()
		}
		const clearFun = () => {
			searchValue.value = ''
			if (props.multiple) {
				modelValue.value = []
			} else {
				modelValue.value = ''
			}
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
			if (props.multiple) {
				emit(
					'change',
					modelValue.value,
					(modelValue.value as ListItem[]).map(item => item.id)
				)
			} else {
				emit('change', modelValue.value)
			}

			validate()
		}
		const validate = () => {
			nextTick(() => {
				FormItemContext?.validate('change')
			})
		}
		expose({ openPopoverFun, origin })
		const draggable = () => {
			const classDraggable = {
				'tag-select': true,
				clearable: props.clearable,
				active: active,
				disabled: props.disabled
			}
			const DraggableProps = {
				onClick: clickHandle,
				onEnd: moveEndTag,
				disabled: disabledDraggable.value
			}
			const deleteKeydownHandle = props.multiple
				? withEventModifiers(
						{
							onKeydown: deleteTagFun
						},
						['delete']
				  )
				: {}
			return (
				<Draggable
					ref={origin}
					list={draggableList.value as ListItem[]}
					class={classDraggable}
					style={{ width: props.width }}
					{...DraggableProps}
					{...deleteKeydownHandle}
					{...withEventModifiers(
						{
							onKeydown: createTagFun
						},
						['enter']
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
										onInput={inputSearchFun}
									></input>

									<div class={['tag-select_arrow', isOpen.value ? ' is-active' : '']}>
										<IconMeriComponentArrowDown />
									</div>

									{props.clearable && hasValue.value ? (
										<div
											class="tag-select_clear"
											onClick={even => {
												even.stopPropagation()
												clearFun()
											}}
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
		const content = () => {
			return (
				slots.options?.(options.value) || (
					<Fragment>
						{props.optionTypeTab ? (
							<m-tabs v-model={tabActive} data={props.tabDataAndOptions} {...props.tabAttrs} />
						) : null}
						{hasSearchOptions.value ? (
							<Scrollbar
								content-max-height={`calc(${props.maxHeight} - ${props.optionTypeTab ? 57 : 16}px)`}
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
						) : (
							slots.empty?.() || <div class="empty-box">暂无内容</div>
						)}
					</Fragment>
				)
			)
		}
		return () => (
			<Popover
				{...props.popoverAttrs}
				trigger="manually"
				isOpen={isOpen.value}
				class="tag-select-popover"
				onShow={openPopoverFun}
				onHide={hidePopoverFun}
			>
				{{
					default: () => draggable(),
					content: () => content()
				}}
			</Popover>
		)
	}
})
