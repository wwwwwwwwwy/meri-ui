import {
	defineComponent,
	h,
	ref,
	Ref,
	computed,
	Teleport,
	watch,
	watchEffect,
	Transition,
	nextTick,
	provide,
	reactive,
	Fragment,
	Component
} from 'vue'
import {
	templateRef,
	onClickOutside,
	useFocus,
	useTemplateRefsList,
	useElementHover,
	useVirtualList
} from '@vueuse/core'
import { Flow, Item } from '../../utils/types'
import Popup from '../../popup/src/Popup'
import _, { divide, flow, escapeRegExp, isEqual, isEmpty } from 'lodash'
import { selectProps, selectEmits, selectSlots } from './SelectProps'
import { usePopupStyle } from './usePopupStyle'
import iconClear from '../assets/clear.svg'
import Tag from '../../tag/src/Tag'
import Option from './Option'
import { selectKey } from './token'
import type { SelectContext } from './token'

type ItemType = Item & { html?: string }

const Select = defineComponent({
	components: {
		Popup,
		Option
	},
	name: 'Select',
	props: selectProps,
	emits: selectEmits,
	slots: selectSlots,
	setup(props, { slots, attrs, emit, expose }) {
		// 当前组件
		const target = templateRef<HTMLElement>('target', null)

		// 当前输入框
		const refInput = templateRef<HTMLElement | HTMLInputElement>('input', null)

		// 当前显示的弹窗
		const refPopup = templateRef<HTMLElement>('popup', null)

		const refsOptions = useTemplateRefsList<InstanceType<typeof Option>>()

		// 私有的展开收齐状态
		const selfOpen = ref(false)

		watch(selfOpen, () => {
			focused.value = selfOpen.value
			if (selfOpen.value) {
				scrollToChecked()
				emit('focus')
			} else {
				emit('blur')
			}
		})

		const focus = () => {
			selfOpen.value = true
		}

		const blur = () => {
			selfOpen.value = false
		}

		const isActive = ref(false)
		const { focused } = useFocus(refInput)
		const isHovered = useElementHover(target)

		const cachedOptions: Ref<Item[]> = ref([])

		const setCacheOptions = (el: Item) => {
			const { id, name } = el
			const isHas = cachedOptions.value.map(e => e.id).includes(id)
			if (!isHas) {
				cachedOptions.value.push(el)
			}
		}

		const optionsArray = computed(() => {
			return cachedOptions.value?.length ? cachedOptions.value : props.options
		})

		const searchVal = ref<string>('')

		const onSearchChange = (event: InputEvent) => {
			searchVal.value = (event.target as HTMLInputElement).value
			emit('search', searchVal.value)
		}

		const getSearchOptions = computed((): ItemType[] => {
			const keyword = searchVal.value.trim()
			if (keyword === '') {
				return optionsArray.value
			}
			const Reg = new RegExp(escapeRegExp(keyword), 'gi')
			const searchArr = optionsArray.value.filter(el => el.name.search(Reg) !== -1)
			return searchArr.map(el => {
				const newEl = { ...el, ...{ html: '' } }
				newEl.html = el.name.replace(Reg, `<span style="color:var(--primary-color)">$&</span>`)
				return newEl
			})
		})

		const getIsEmpty = computed(() => {
			return getSearchOptions.value.length === 0
		})

		const selectItems: Ref<Item[]> = ref([])

		const getSelectNames = computed(() => {
			return props.multiple ? selectItems.value.map(el => el.name) : selectItems.value[0]?.name || ''
		})

		const getSelectIds = computed(() => {
			return props.multiple ? selectItems.value.map(el => el.id) : selectItems.value[0]?.id || ''
		})

		const getSize = computed(() => {
			let size = 208
			switch (props.size) {
				case 'small':
					size = 96
					break
				case 'medium':
					size = 240
					break
				case 'large':
					size = 408
					break
				default:
					size = props.size
					break
			}
			return size
		})

		const getTriggerSize = computed(() => {
			return props.mode === 'tags' ? { minWidth: `${getSize.value}px` } : { width: `${getSize.value}px` }
		})

		const getMenuSize = computed(() => {
			return { width: `${getSize.value}px` }
		})

		watchEffect(() => {
			emit('update:modelValue', getSelectIds)
		})

		watch(
			() => props.modelValue,
			newVal => {
				if (isEqual(newVal, getSelectIds.value)) return
				let newIds = newVal
				if (typeof newVal === 'string') {
					newIds = [newVal]
				}
				const newSelectItems = optionsArray.value.filter(el => newIds.includes(el.id))
				selectItems.value = newSelectItems
			}
		)

		const isShowValue = computed(() => {
			return selectItems.value && selectItems.value.length > 0
		})

		const getTagText = (text: string): string => {
			if (props.maxTagTextLength && text.length > props.maxTagTextLength) {
				return `${text.slice(0, props.maxTagTextLength)}...`
			}
			return text
		}
		const getHideNum = computed(() => {
			return props.maxTagCount ? getSelectNames.value.length - props.maxTagCount : 0
		})

		const handleClickTrigger = (event: Event) => {
			if (props.disabled) {
				event.preventDefault()
				return
			}
			isActive.value = true
			focused.value = true
			selfOpen.value = !selfOpen.value
		}

		const handleClickItem = (event: MouseEvent, el: Item): void => {
			focused.value = true
			if (el.disabled) {
				event.stopPropagation()
				return
			}
			if (!props.multiple) {
				selectItems.value = [el]
				selfOpen.value = false
				searchVal.value = ''
				emit('change', getSelectIds.value)
				return
			}
			if (!getSelectIds.value.includes(el.id)) {
				if (props.multipleLimit && selectItems.value.length >= props.multipleLimit) return
				selectItems.value.push(el)
			} else {
				const index = selectItems.value.findIndex(item => item.id === el.id)
				selectItems.value.splice(index, 1)
			}
			emit('change', getSelectIds.value)
		}

		const handleClear = (event: MouseEvent) => {
			event.stopPropagation()
			selectItems.value = []
			emit('clear')
		}

		const handleTagClose = (event: MouseEvent, index: number) => {
			event.stopPropagation()
			const item = selectItems.value.splice(index, 1)
			emit('remove', item)
		}

		const handleCheckBoxClick = (event: MouseEvent, el: Item) => {
			event.stopPropagation()
			handleClickItem(event, el)
		}

		onClickOutside(
			target,
			event => {
				selfOpen.value = false
				isActive.value = false
			},
			{ ignore: [refPopup] }
		)

		const { windowStyle } = usePopupStyle(target, 10, undefined, props.flow)
		const { list, containerProps, wrapperProps, scrollTo } = useVirtualList(getSearchOptions, {
			// Keep `itemHeight` in sync with the item's row.
			itemHeight: 40,
			overscan: 10
		})

		const scrollToChecked = () => {
			const filterOptions = optionsArray.value
				.map((item, index) => ({ ...item, index }))
				.filter(el => {
					if (typeof getSelectIds.value === 'string') {
						return el.id === getSelectIds.value
					}
					return getSelectIds.value.includes(el.id)
				})
			const index = filterOptions.at(0)?.index || 0

			nextTick(() => {
				if (props.virtual) {
					console.log('index', index)
					scrollTo(index as number)
					return
				}
				const el = refsOptions.value.at(index as number)
				const top = el?.$el.offsetTop || 0
				refPopup.value.scrollTop = top
			})
		}
		// 依赖注入
		provide(
			selectKey,
			reactive({
				props,
				searchVal,
				getSelectIds,
				optionsArray,
				handleClickItem,
				handleCheckBoxClick,
				setCacheOptions
			}) as unknown as SelectContext
		)

		expose({
			blur,
			focus
		})

		const selectRender = () => {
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
							<span class="inner-select-tags">
								{tags}
								{endTag}
							</span>
						)
					case 'multiple':
						return (
							<span class="inner-select-tags">
								已选择<span class="m-select-num">{selectItems.value.length}</span>项
							</span>
						)
					default:
						return <span class="m-select-value">{getSelectNames.value}</span>
				}
			}
			// 输入框
			const input = (
				<div class="inner-select" style={getTriggerSize.value} size={props.size} active={isActive.value}>
					{slots.prefix ? <span class="inner-select-prefix">{slots.prefix?.()}</span> : null}
					{isShowValue.value ? valueRender(props.multiple ? props.mode : 'default') : null}
					{props.searchable ? (
						<input
							ref="input"
							v-show={!isShowValue.value || props.multiple}
							value={searchVal.value || undefined}
							class="inner-select-input"
							active={isActive.value}
							placeholder={isShowValue.value ? '' : props.placeholder}
							type="text"
							oninput={onSearchChange}
						/>
					) : (
						<span v-show={!isShowValue.value} class="placeholder">
							{props.placeholder}
						</span>
					)}
				</div>
			)
			// 下拉图标和清空图标
			const icon = slots.suffixIcon?.() || (
				<span class={['icon', 'IconUp', selfOpen.value ? 'rotate' : '']}></span>
			)
			const clearIcon = slots.clearIcon?.() || (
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
			const option = props.virtual ? (
				<div {...containerProps} style={{ height: getIsEmpty.value ? '0px' : '300px' }}>
					<div {...wrapperProps.value}>
						{list.value.map(item => {
							return (
								<Option
									ref={refsOptions.value.set}
									key={item.index}
									value={item.data.id}
									label={item.data.name}
									disabled={item.data.disabled || false}
								></Option>
							)
						})}
					</div>
				</div>
			) : (
				getSearchOptions.value.map((el: ItemType) => (
					<Option
						ref={refsOptions.value.set}
						value={el.id}
						label={el.name}
						disabled={el.disabled || false}
					></Option>
				))
			)
			const window = (
				<Teleport to="body">
					<Transition name="zoom-in-top">
						{
							<div
								ref="popup"
								v-show={selfOpen.value}
								class="m-select-menu"
								size={props.size}
								virtual={props.virtual}
								style={{ ...windowStyle, ...getMenuSize.value }}
							>
								{slots.panelHeader?.()}
								{slots.default?.() || option}
								{slots.panelFooter?.()}
								{getIsEmpty.value
									? slots.empty?.() || <div class="m-select-menu-empty">暂无内容</div>
									: null}
							</div>
						}
					</Transition>
				</Teleport>
			)

			// 弹窗的内容
			return (
				<div {...selectProps} ref="target">
					{slots.trigger?.() || input}
					{isShowValue.value && props.clearable && isHovered.value ? clearIcon : icon}
					{window}
				</div>
			)
		}
		return { blur, focus, selectRender }
	},
	render() {
		return this.selectRender()
	}
})
export default Select
