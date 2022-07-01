import { defineComponent, h, ref, Ref, computed, Teleport, watch, watchEffect, Transition } from 'vue'
import { Flow, Item } from '../../utils/types'
import Popup from '../../popup/src/Popup'
import _, { divide, flow, escapeRegExp } from 'lodash'
import { selectProps, selectEmits, selectSlots } from './SelectProps'
import { templateRef, onClickOutside, useFocus } from '@vueuse/core'
import { usePopupStyle } from './usePopupStyle'
import iconClear from '../assets/clear.svg'
import Tag from '../../tag/src/Tag'
import Checkbox from '../../checkbox/src/Checkbox'
import { State } from '../../checkbox/src/CheckboxProps'

type ItemType = Item & { html?: string }

const Select = defineComponent({
	components: {
		Popup
	},
	name: 'Select',
	props: selectProps,
	emits: selectEmits,
	slots: selectSlots,
	setup(props, { slots, attrs, emit }) {
		// 当前组件
		const target = templateRef<HTMLElement>('target', null)
		// 当前图标
		const refIcon = templateRef<HTMLElement>('icon', null)
		// 当前输入框
		const refInput = templateRef<HTMLElement | HTMLInputElement>('input', null)
		// 当前弹窗的对象
		const redWindow = templateRef<HTMLElement>('window', null)
		// 当前显示的弹窗
		const refPopup = templateRef<HTMLElement>('popup', null)

		// 私有的展开收齐状态
		const selfOpen = ref(false)

		const isActive = ref(false)
		const { focused } = useFocus(refInput)
		watch(selfOpen, () => {
			focused.value = selfOpen.value
		})

		const searchVal = ref('')
		watchEffect(() => {
			emit('search', searchVal.value)
		})
		const getSearchOptions = computed((): ItemType[] => {
			const keyword = searchVal.value.trim()
			if (keyword === '') {
				return props.options
			}
			const Reg = new RegExp(escapeRegExp(keyword), 'gi')
			const searchArr = props.options.filter(el => el.name.search(Reg) !== -1)
			return searchArr.map(el => {
				const newEl = { ...el, ...{ html: '' } }
				newEl.html = el.name.replace(Reg, `<span style="color:var(--primary-color)">$&</span>`)
				return newEl
			})
		})
		const getIsEmpty = computed(() => {
			return getSearchOptions.value.length ? false : true
		})
		const selectItems: Ref<Item[]> = ref([])
		const getSelectNames = computed(() => {
			return props.multiple ? selectItems.value.map(el => el.name) : selectItems.value[0]?.name || ''
		})
		const getSelectIds = computed(() => {
			return props.multiple ? selectItems.value.map(el => el.id) : selectItems.value[0]?.id || ''
		})

		watchEffect(() => {
			emit('update:modelValue', getSelectIds)
		})

		const isShowValue = computed(() => {
			return selectItems.value && selectItems.value.length > 0
		})

		const open = computed(() => (props.open === void 0 ? selfOpen.value : props.open))

		const handleClickTrigger = (event: Event) => {
			if (props.disabled) {
				event.preventDefault()
				return
			}
			isActive.value = true
			focused.value = true
			selfOpen.value = !selfOpen.value
		}

		const getIsSelect = (el: Item): boolean => {
			if (props.multiple || searchVal.value) return false
			if (Array.isArray(getSelectIds.value)) {
				return getSelectIds.value.includes(el.id)
			}
			return getSelectIds.value === el.id
		}

		const getIsCheck = (el: Item): State => {
			if (Array.isArray(getSelectIds.value)) {
				return getSelectIds.value.includes(el.id) ? State.checked : State.uncheck
			}
			return State.uncheck
		}

		const getTagText = (text: string): string => {
			if (props.maxTagTextLength && text.length > props.maxTagTextLength) {
				return `${text.slice(0, props.maxTagTextLength)}...`
			}
			return text
		}
		const getHideNum = computed(() => {
			return props.maxTagCount ? getSelectNames.value.length - props.maxTagCount : 0
		})

		const handleClickItem = (el: Item, event: MouseEvent): void => {
			focused.value = true
			if (el.disabled) {
				event.stopPropagation()
				return
			}
			if (!props.multiple) {
				selectItems.value = [el]
				selfOpen.value = false
				searchVal.value = ''
				return
			}
			if (!getSelectIds.value.includes(el.id)) {
				selectItems.value.push(el)
			} else {
				const index = selectItems.value.findIndex(item => item.id === el.id)
				selectItems.value.splice(index, 1)
			}
		}

		const handleClear = (event: MouseEvent) => {
			event.stopPropagation()
			selectItems.value = []
		}

		const handleTagClose = (event: MouseEvent, index: number) => {
			event.stopPropagation()
			selectItems.value.splice(index, 1)
		}

		const handleCheckBoxClick = (event: MouseEvent, el: Item) => {
			event.stopPropagation()
			handleClickItem(el, event)
		}

		onClickOutside(
			target,
			event => {
				selfOpen.value = false
				isActive.value = false
			},
			{ ignore: [refPopup] }
		)

		const { windowStyle } = usePopupStyle(target, 10)

		return () => {
			// 获取按钮是Icon 合适对应得Select
			const classNames = ['m-select']
			const disabled = props.disabled
			if (disabled) classNames.push('disabled')

			const selectProps = {
				...attrs,
				disabled,
				onClick: handleClickTrigger,
				class: classNames
			}

			// 当前显示选中的内容
			const valueRender = (mode: 'multiple' | 'tags' | 'default') => {
				switch (mode) {
					case 'tags':
						const tags = (getSelectNames.value as unknown as string[])
							.slice(0, props.maxTagCount || -1)
							.map((name, index) => {
								return (
									<Tag
										onClose={e => {
											handleTagClose(e, index)
										}}
										onClick={handleClickTrigger}
									>
										{getTagText(name)}
									</Tag>
								)
							})
						const endTag = (
							<Tag v-show={getHideNum.value > 0} closable={false}>
								+{getHideNum.value}
							</Tag>
						)
						return (
							<span>
								{tags}
								{endTag}
							</span>
						)
					case 'multiple':
						return (
							<span>
								已选择<span class="m-select-num">{selectItems.value.length}</span>项
							</span>
						)
					default:
						return getSelectNames.value
				}
			}
			const input = (
				<div class="inner-select" size={props.size} active={isActive.value}>
					{slots.prefix ? <span class="inner-select-prefix">{slots.prefix?.()}</span> : null}
					{isShowValue.value ? valueRender(props.multiple ? props.mode : 'default') : null}
					{props.searchable ? (
						<input
							ref="input"
							v-show={!isShowValue.value || props.multiple}
							v-model={searchVal.value}
							class="inner-select-input"
							active={isActive.value}
							placeholder={isShowValue ? '' : props.placeholder}
							type="text"
						/>
					) : (
						<span v-show={!isShowValue.value} class="placeholder">
							{props.placeholder}
						</span>
					)}
				</div>
			)
			// 下拉图标和清空图标
			const icon = <span class={['icon', 'IconUp', open.value ? 'rotate' : '']}></span>
			const clearIcon = (
				<span
					class="icon"
					onClick={(e: MouseEvent) => {
						handleClear(e)
					}}
				>
					<img src={iconClear}></img>
				</span>
			)
			// 下拉弹窗
			const window = (
				<Teleport to="body">
					<Transition name="zoom-in-top">
						{open.value ? (
							<div ref="popup" class="m-select-menu" size={props.size} style={windowStyle}>
								{getSearchOptions.value.map((el: ItemType) => (
									<span
										class={['m-select-menu-item']}
										checked={getIsSelect(el)}
										disabled={el.disabled || false}
										onClick={event => {
											handleClickItem(el, event)
										}}
									>
										{props.multiple ? (
											<Checkbox
												modelValue={getIsCheck(el)}
												disabled={el.disabled}
												onClick={(value, event) => {
													handleCheckBoxClick(event, el)
												}}
											></Checkbox>
										) : null}
										<span v-html={el.html || el.name} class="m-select-menu-item-name"></span>
									</span>
								))}
								{getIsEmpty ? (
									slots.empty ? (
										slots.empty?.()
									) : (
										<div class="m-select-menu-empty">{'暂无内容'}</div>
									)
								) : null}
							</div>
						) : null}
					</Transition>
				</Teleport>
			)

			// 弹窗的内容
			return (
				<div {...selectProps} ref="target">
					{slots.trigger ? slots.trigger?.() : input}
					{isShowValue.value && props.clearable ? clearIcon : icon}
					{window}
				</div>
			)
		}
	}
})
export default Select
