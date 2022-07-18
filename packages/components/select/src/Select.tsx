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
	toRaw
} from 'vue'
import {
	templateRef,
	onClickOutside,
	useFocus,
	useTemplateRefsList,
	useElementHover,
	useVirtualList
} from '@vueuse/core'
import { Item, Size } from '../../utils/types'
import _, { escapeRegExp, isEqual, isNil } from 'lodash'
import { selectProps, selectEmits, selectSlots } from './SelectProps'
import { usePopupStyle } from './usePopupStyle'
import iconClear from '../assets/clear.svg'
import { selectKey } from './token'
import type { SelectContext, ItemType } from './token'
import { ButtonType } from '../../button/src/ButtonProps'
// @ts-ignore
import { IconMeriComponentCancel, IconMeriComponentArrowUp } from 'meri-icon'
import 'meri-icon/lib/style.css'

import Option from './Option'
import Popup from '../../popup/src/Popup'
import Tag from './Tag'
import Button from '../../button/src/Button'

const Select = defineComponent({
	components: {
		Popup,
		Option,
		Button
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

		const refPopupContent = templateRef<HTMLElement>('content', null)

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
			if (props.autoClearSearch) {
				searchVal.value = ''
				emit("search",searchVal.value)
			}
		}
		const confirm = () => {
			emit("confirm")
		}
		const isActive = ref(false)
		const { focused } = useFocus(refInput)
		const isHovered = useElementHover(target)

		const cachedOptions: Ref<ItemType[]> = ref([])

		const setCacheOptions = (el: ItemType) => {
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
			return isNil(props.isShowEmpty) ? getSearchOptions.value.length === 0 : props.isShowEmpty
		})

		const getPlaceholder = computed(() => {
			if (isShowValue.value) return ''
			if (props.placeholder) return props.placeholder
			return props.searchable ? '搜索或选择内容' : '请选择'
		})

		const selectItems: Ref<ItemType[]> = ref([])

		const cacheSelectItems: Ref<ItemType[]> = ref([])

		const getSelectItems = computed(() => {
			return props.hasConfirm ? cacheSelectItems.value : selectItems.value
		})

		const getSelectNames = computed(() => {
			const names = getSelectItems.value.map(el => el.showName || el.name)
			return props.multiple ? names : names[0] || ''
		})

		const getSelectIds = computed(() => {
			return props.multiple ? selectItems.value.map(el => el.id) : selectItems.value[0]?.id || ''
		})

		const countSize = (size: string | number): number => {
			let width = 208
			switch (size) {
				case 'small':
					width = 185
					break
				case 'medium':
					width = 240
					break
				case 'large':
					width = 408
					break
				default:
					width = typeof size === 'number' ? size : 208
					break
			}
			return width
		}

		const getSize = computed(() => {
			return countSize(props.size)
		})

		const getMenuSize = computed(() => {
			return countSize(props.menuSize || props.size)
		})

		const getTriggerSizeProp = computed(() => {
			return props.mode === 'tags' || props.size === 'auto'
				? { width: `${getSize.value}px` }
				: { width: `${getSize.value}px` }
		})

		const getMenuSizeProp = computed(() => {
			return props.menuSize === 'auto'
				? { minWidth: `${getMenuSize.value}px` }
				: { width: `${getMenuSize.value}px` }
		})

		watchEffect(() => {
			// console.log('emitupdate')
			nextTick(() => {
				console.log('更新数据为',getSelectIds.value)
				emit('update:modelValue', getSelectIds.value)
			})
		})
		watch(
			() => props.modelValue,
			newVal => {
				console.log('select组件modelValue改变')
				if (isEqual(newVal, getSelectIds.value)) return
				const newIds = typeof newVal === 'string' ? [newVal] : newVal
				selectItems.value = optionsArray.value.filter(el => newIds.includes(el.id))
				cacheSelectItems.value = [...selectItems.value]
			}
		)

		const isShowValue = computed(() => {
			return getSelectItems.value && getSelectItems.value.length > 0
		})

		const getIsShowClear = computed(() => {
			return isShowValue.value && props.clearable && isHovered.value && !props.disabled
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

		const handleConfirm = () => {
			cacheSelectItems.value = [...selectItems.value]
			blur()
			confirm()
		}

		const handleCancel = () => {
			selectItems.value = [...cacheSelectItems.value]
			blur()
		}

		const handleClickTrigger = (event: Event) => {
			if (props.disabled) {
				event.preventDefault()
				return
			}
			isActive.value = true
			focused.value = true
			selfOpen.value = !selfOpen.value
		}

		const handleClickItem = (event: MouseEvent, el: ItemType): void => {
			focused.value = true
			if (el.disabled) {
				event.stopPropagation()
				return
			}
			if (!props.multiple) {
				selectItems.value = [el]
				blur()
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
			cacheSelectItems.value = []
			emit('clear')
		}

		const handleTagClose = (event: MouseEvent, index: number) => {
			event.stopPropagation()
			const item = selectItems.value.splice(index, 1)
			if (props.hasConfirm) {
				cacheSelectItems.value = selectItems.value
			}
			emit('remove', item)
		}

		const handleCheckBoxClick = (event: MouseEvent, el: ItemType) => {
			event.stopPropagation()
			handleClickItem(event, el)
		}

		onClickOutside(
			target,
			event => {
				if (props.hasConfirm) {
					handleCancel()
					return
				}
				blur()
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
				const el = refPopup.value.querySelectorAll('.m-select-menu-item')[index] as HTMLElement
				const top = el?.offsetTop - 40 || 0
				refPopupContent.value.scrollTop = top
			})
		}
		// 依赖注入
		provide(
			selectKey,
			reactive({
				props,
				searchVal,
				getSelectIds,
				getSelectNames,
				optionsArray,
				handleClickItem,
				handleCheckBoxClick,
				setCacheOptions,
				getSearchOptions,
				getHideNum
			}) as unknown as SelectContext
		)

		const selectRender = () => {
			// 获取按钮是Icon 合适对应得Select
			const classNames = ['m-select']
			const disabled = props.disabled
			if (disabled) classNames.push('disabled')

			const selectProps = {
				...attrs,
				disabled,
				mode: props.mode,
				onClick: handleClickTrigger,
				class: classNames
			}

			// 当前显示选中的内容
			const valueRender = (mode: 'multiple' | 'tags' | 'default') => {
				switch (mode) {
					case 'tags':
						const tags = (getSelectNames.value as unknown as string[])
							.slice(0, props.maxTagCount > 0 ? props.maxTagCount : undefined)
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
						const endTag = getHideNum.value > 0 ? <Tag closable={false}>+{getHideNum.value}</Tag> : null
						return (
							<span class="m-select-inner-tags">
								{tags}
								{endTag}
							</span>
						)
					case 'multiple':
						return (
							<span class="m-select-inner-multiple">
								已选择
								<span class="m-select-inner-num">{getSelectItems.value.length}</span>项
							</span>
						)
					default:
						return (
							<span searchable={props.searchable} class="m-select-inner-value">
								{getSelectNames.value}
							</span>
						)
				}
			}

			// 输入框
			const input = (
				<div
					class="m-select-inner"
					disabled={props.disabled}
					style={getTriggerSizeProp.value}
					size={props.size}
					active={isActive.value}
				>
					{slots.prefix || props.prefix ? (
						<span class="m-select-inner-prefix">{slots.prefix?.() || props.prefix}</span>
					) : null}
					{isShowValue.value ? valueRender(props.multiple ? props.mode : 'default') : null}
					{props.searchable ? (
						<input
							ref="input"
							v-show={!isShowValue.value || props.multiple}
							value={searchVal.value || undefined}
							class="m-select-inner-input"
							active={isActive.value}
							placeholder={isShowValue.value ? '' : getPlaceholder.value}
							type="text"
							oninput={onSearchChange}
						/>
					) : (
						<span v-show={!isShowValue.value} class="m-select-placeholder">
							{getPlaceholder.value}
						</span>
					)}
				</div>
			)

			// 下拉图标和清空图标
			const icon = slots.suffixIcon?.() || (
				<span class={['m-select-icon', selfOpen.value ? 'm-select-rotate' : '']}>
					<IconMeriComponentArrowUp></IconMeriComponentArrowUp>
				</span>
			)
			const clearIcon = slots.clearIcon?.() || (
				<span
					class="m-select-icon"
					onClick={(e: MouseEvent) => {
						handleClear(e)
					}}
				>
					<IconMeriComponentCancel></IconMeriComponentCancel>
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
									notRequiredFilter
									key={item.index}
									value={item.data.id}
									label={item.data.name}
									html={item.data.html}
									disabled={item.data.disabled || false}
								></Option>
							)
						})}
					</div>
				</div>
			) : (
				<section ref="content" class="m-select-menu-content" isEmpty={getIsEmpty.value}>
					{getSearchOptions.value.map((el: ItemType) => (
						<Option
							ref={refsOptions.value.set}
							notRequiredFilter
							value={el.id}
							label={el.name}
							html={el.html}
							disabled={el.disabled || false}
						></Option>
					))}
				</section>
			)

			// footer
			const footer = props.hasConfirm ? (
				<section v-show={!getIsEmpty.value} class="m-select-menu-footer">
					<Button
						type={ButtonType.default}
						size={Size.small}
						style="margin-right:16px"
						onClick={handleCancel}
					>
						取消
					</Button>
					<Button type={ButtonType.primary} size={Size.small} onClick={handleConfirm}>
						确定
					</Button>
				</section>
			) : null

			// window
			const window = (
				<Teleport to="body">
					<Transition name="zoom-in-top">
						{/* {selfOpen.value ? ( */}
							<div
								ref="popup"
								class="m-select-menu"
								size={props.size}
								virtual={props.virtual}
								style={{ ...windowStyle, ...getMenuSizeProp.value }}
								v-show={selfOpen.value}
							>
								{slots.panelHeader?.()}
								{slots.default ? (
									<section ref="content" class="m-select-menu-content" isEmpty={getIsEmpty.value}>
										{slots.default?.()}
									</section>
								) : (
									option
								)}
								{getIsEmpty.value
									? slots.empty?.() || <div class="m-select-menu-empty">暂无内容</div>
									: null}
								{slots.panelFooter?.() || footer}
							</div>
						{/* ) : null} */}
					</Transition>
				</Teleport>
			)

			// 弹窗的内容
			return (
				<div ref="target" {...selectProps}>
					{slots.trigger?.() || input}
					{getIsShowClear.value ? clearIcon : icon}
					{window}
				</div>
			)
		}
		return { blur, focus, selectRender, selfOpen, optionsArray }
	},
	render() {
		return this.selectRender()
	}
})
export default Select
