import { defineComponent, computed, ref, nextTick, inject, h, withModifiers, Fragment, onMounted } from 'vue'
import { FormItemContextKey } from '../../utils/injectionKey'
import { selectCreateProps, ListItem } from './SelectCreateTypes'
import Popover from '../../popover'
import Scrollbar from '../../scrollbar'
import { IconMeriComponentClose, IconMeriComponentCancel, IconMeriComponentArrowDown } from 'meri-icon'
import Draggable from 'vuedraggable'
import { withEventModifiers } from '../../utils/withEventModifiers'
import { escapeRegExp, uniqueId } from 'lodash'
import Msearch from '../../search'
export default defineComponent({
	name: 'SelectCreate',
	props: selectCreateProps,
	emits: [
		'update:modelValue',
		'update:searchValue',
		'clear',
		'input',
		'change',
		'moveEnd',
		'show',
		'hide',
		'createSelect',
		'deleteSelect'
	],
	setup(props, { emit, slots, expose }) {
		const FormItemContext = inject(FormItemContextKey)
		const modelValue = computed({
			get() {
				if (props.multiple) {
					return props.modelValue || []
				} else {
					searchValue.value = activeName.value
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
					console.log(searchValue.value);
					return props.tabDataAndOptions?.find(item => item.id === tabActive.value)?.options || []
				}
				return props.options
			},
			set(val) {
				return val
			}
		})
		const createOptions = ref<ListItem[]>([])
		const optionsList = computed(() => {
			return [...options.value, ...createOptions.value]
		})
		const activeName = computed(() => optionsList.value.find(item => item.id === props.modelValue)?.name || '')
		const search = ref('')
		const searchValue = computed({
			get() {
				if (typeof props.searchValue !== 'undefined') {
					return props.searchValue
				}
				return search.value
			},
			set(val: string) {
				search.value = val
				if (typeof props.searchValue !== 'undefined') {
					emit('update:searchValue', val)
					return val
				}
				return val
			}
		})
		const hasSearchOptions = computed(
			() =>
				optionsList.value.filter((item: { name: string | string[] }) => item.name.includes(searchValue.value))
					.length > 0
		)
		const active = ref(false)
		const isOpen = ref(false)
		const origin = ref()
		const MsearchRef = ref()
		const hasValue = computed(() => draggableList.value?.length > 0)
		const clickHandle = () => {
			if (props.disabled) {
				return
			}
			isOpen.value = true
		}
		const scrollbarRef = ref()
		const openPopoverFun = () => {
			searchValue.value = ''
			active.value = true
			isOpen.value = true
			window.addEventListener('click', closePopover, true)
			emit('show')
			if (props.panelHeader) {
				nextTick(() => {
					MsearchRef.value.inputRef.focus()
				})
			}
		}
		const hidePopoverFun = () => {
			window.removeEventListener('click', closePopover, true)
			active.value = false
			if (props.multiple) {
				searchValue.value = ''
			} else {
				searchValue.value = placeholder.value !== props.placeholder ? placeholder.value : ''
			}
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
			let arrTab: any[] = []
			if (props.optionTypeTab) {
				props.tabDataAndOptions.forEach(item => {
					if (item.id !== tabActive.value) {
						arrTab = [...arrTab, ...item.options]
					}
				})
			}
			const option = [...optionsList.value, ...arrTab].find(item => item.id === modelValue.value)
			return modelValue.value ? option ? [option] : [] : []
		})
		const disabledDraggable = computed(() => {
			if (props.multiple) {
				return props.disabledDraggable
			}
			return false
		})
		const placeholder = computed(() => {
			if (props.multiple) {
				return draggableList.value.length > 0 ? '' : props.placeholder
			}
			return draggableList.value.length > 0 ? (draggableList.value[0] as ListItem)?.name : props.placeholder
		})
		const readonly = computed(() => {
			if (props.multiple) {
				return !active.value
			} else if (props.panelHeader) {
				return true
			}
			return !active.value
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
				isOpen.value = false
				modelValue.value = data.id
			}
			changeModelValue()
		}
		const createSelectFun = () => {
			if (searchValue.value && !hasSearchOptions.value) {
				const params = {
					id: uniqueId('create') + '-' + searchValue.value,
					name: searchValue.value,
					type: 'create'
				}
				addTagFun(params)
				if (props.multiple) {
					searchValue.value = ''
				}
				searchValue.value = ''
				createOptions.value.push(params)
				emit('createSelect', params)
			}
		}
		const deleteTagFun = () => {
			if (!searchValue.value && draggableList.value.length > 0 && props.multiple) {
				const lastItem = (modelValue.value as ListItem[]).pop()
				emit('deleteSelect', lastItem)
				updateModelValue()
				changeModelValue()
			}
		}
		const moveEndTag = (evt: any, originalEvent: any) => {
			console.log(evt)
			console.log(originalEvent)
			emit('moveEnd', evt, originalEvent)
			updateModelValue()
			changeModelValue()
		}
		const inputSearchFun = (e: any) => {
			if (props.panelHeader) {
				searchValue.value = e
			} else {
				searchValue.value = e?.target?.value
			}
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
			const popover = document.querySelector('.select-create-popover')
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
		const onScrollbarMounted = () => {
			if (!props.multiple) {
				nextTick(() => {
					const index = optionsList.value.findIndex(item => item.id === props.modelValue)
					if (index >= 2) {
						const scrollTop = (index - 2) * 40
						scrollbarRef.value.scrollTo(0, scrollTop)
					}
				})
			}
		}
		const items = (data: { element: { name: any }; index: number }) => {
			return (
				<div class="select-create_tag-box">
					<div v-ellipsis class="tag-box-text m-ellipsis">
						{data.element.name}
					</div>
					<div
						class="tag-box-colse"
						onClick={withModifiers(() => {
							deleteOneFun(data.index)
						}, ['stop'])}
					>
						{props.disabled ? '' : <IconMeriComponentClose />}
					</div>
				</div>
			)
		}
		const draggable = () => {
			const classDraggable = {
				'select-create': true,
				'panel-header': props.panelHeader,
				clearable: props.clearable,
				'search-value': !!props.modelValue,
				active: active.value,
				disabled: props.disabled
			}
			const DraggableProps = {
				onClick: clickHandle,
				onEnd: moveEndTag,
				disabled: props.disabled || disabledDraggable.value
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
							onKeydown: createSelectFun
						},
						['enter']
					)}
				>
					{{
						item: (data: { element: { name: any }; index: number }) => {
							if (props.multiple) {
								return items(data)
							}
							return ''
						},
						footer: () => (
							<Fragment>
								<div class="select-create_input">
									<input
										value={
											props.panelHeader && !props.multiple ? activeName.value : searchValue.value
										}
										placeholder={placeholder.value}
										onInput={inputSearchFun}
										readonly={readonly.value}
									></input>

									<div class={['select-create_arrow', isOpen.value ? ' is-active' : '']}>
										<IconMeriComponentArrowDown />
									</div>

									{props.clearable && hasValue.value && !props.disabled ? (
										<div
											class="select-create_clear"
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
		const panelHeader = () => {
			return props.panelHeader ? (
				<div
					class="select-create_search"
					{...withEventModifiers(
						{
							onKeydown: createSelectFun
						},
						['enter']
					)}
				>
					<Msearch
						ref={MsearchRef}
						placeholder={props.searchPlaceholder}
						clearable={false}
						onChange={inputSearchFun}
					/>
				</div>
			) : null
		}
		const scrollbar = () => {
			return hasSearchOptions.value ? (
				<Scrollbar content-max-height={props.maxHeight} ref={scrollbarRef} onMounted={onScrollbarMounted}>
					<div class="select-create_options">
						{optionsList.value.map(item => {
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
										<span
											innerHTML={item.name.replace(
												new RegExp(escapeRegExp(searchValue.value), 'gi'),
												`<span style="color:var(--primary-color)">$&</span>`
											)}
										></span>
									</div>
								)
							}
							return ''
						})}
					</div>
				</Scrollbar>
			) : (
				slots.empty?.() || (
					<div class="select-create_options">
						<div class={['opiton-item', 'm-ellipsis']} onClick={createSelectFun}>
							添加「<b>{searchValue.value}</b>」为选项
						</div>
					</div>
				)
			)
		}
		const content = () => {
			return (
				slots.options?.(options.value) || (
					<Fragment>
						{props.optionTypeTab ? (
							<m-tabs v-model={tabActive.value} data={props.tabDataAndOptions} {...props.tabAttrs} />
						) : null}
						{panelHeader()}
						{scrollbar()}
					</Fragment>
				)
			)
		}
		const maxHeight = props.panelHeader
			? props.optionTypeTab
				? props.maxHeight + 48 + 46
				: props.maxHeight + 48
			: props.optionTypeTab
			? props.maxHeight + 16 + 46
			: props.maxHeight + 16
		return () => (
			<Popover
				placement='bottom'
				showArrow={false}
				{...props.popoverAttrs}
				transition="m-select-zoom"
				trigger="manually"
				isOpen={isOpen.value}
				class={{ 'select-create-popover': true, 'panel-header': props.panelHeader }}
				onShow={openPopoverFun}
				onHide={hidePopoverFun}
				style={{ '--select-create-popover-max-height': maxHeight + 'px' }}
			>
				{{
					default: () => draggable(),
					content: () => content()
				}}
			</Popover>
		)
	}
})
