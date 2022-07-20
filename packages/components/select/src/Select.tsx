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
import { templateRef, onClickOutside, useTemplateRefsList, useVirtualList,useElementVisibility } from '@vueuse/core'
import { Size } from '../../utils/types'
import _, { escapeRegExp, isEqual, isNil } from 'lodash'
import { selectProps, selectEmits, selectSlots } from './SelectProps'
import { usePopupStyle } from './usePopupStyle'
import { selectKey } from './token'
import type { SelectContext, ItemType } from './token'
import { ButtonType } from '../../button/src/ButtonProps'
// @ts-ignore
import 'meri-icon/lib/style.css'

import Option from './Option'
import Popup from '../../popup/src/Popup'
import Button from '../../button/src/Button'
import SelectHeader from '../../selectHeader/src/SelectHeader'

const Select = defineComponent({
	components: {
		Popup,
		Option,
		Button,
		SelectHeader
	},
	name: 'Select',
	props: selectProps,
	emits: selectEmits,
	slots: selectSlots,
	setup(props, { slots, attrs, emit, expose }) {
		// 当前组件
		const target = templateRef<HTMLElement>('target', null)

		const refTrigger = templateRef<HTMLElement>('trigger', null)

		// 当前显示的弹窗
		const refPopup = templateRef<HTMLElement>('popup', null)

		const refPopupContent = templateRef<HTMLElement>('content', null)

		const refsOptions = useTemplateRefsList<InstanceType<typeof Option>>()
		console.log(slots)
		// 私有的展开收齐状态
		const selfOpen = ref(false)

		watch(selfOpen, () => {
			if (selfOpen.value) {
				refTrigger.value.focus()
				scrollToChecked()
				emit('focus')
			} else {
				refTrigger.value.blur()
				handleCancel()
				emit('blur')
			}
		})

		const focus = () => {
			selfOpen.value = true
		}

		const blur = () => {
			selfOpen.value = false
		}

		const cachedOptions: Ref<ItemType[]> = ref([])

		const setCacheOptions = (el: ItemType) => {
			const { id, name } = el
			const isHas = cachedOptions.value.map(e => e.id).includes(id)
			if (!isHas) {
				cachedOptions.value.push(el)
			}
		}

		const optionsArray = computed(() => {
			return props.options.length
				? props.options.map(el => {
						if (typeof el === 'string' || typeof el === 'number') {
							return {
								id: el,
								name: el
							}
						}
						return el
				  })
				: cachedOptions.value
		})

		const searchVal = ref<string>('')

		const onSearchChange = (val: string) => {
			searchVal.value = val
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
			return props.multiple || props.isTree ? selectItems.value.map(el => el.id) : selectItems.value[0]?.id || ''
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

		const getMenuSize = computed(() => {
			return countSize(props.menuSize || props.size)
		})

		const getMenuSizeProp = computed(() => {
			return props.menuSize === 'auto'
				? { minWidth: `${getMenuSize.value}px` }
				: { width: `${getMenuSize.value}px` }
		})

		const getScrollSizeProp = computed(() => {
			return props.maxScrollHeight ? { maxHeight: `${props.maxScrollHeight}px` } : {}
		})

		const getVirtualProp = computed(() => {
			if (getIsEmpty.value) return { height: '0px' }
			return { height: `${props.maxScrollHeight || 308}px` }
		})

		watchEffect(() => {
			if (!props.hasConfirm) {
				cacheSelectItems.value = [...selectItems.value]
			}
		})

		const updateModelValue = () => {
			emit('update:modelValue', getSelectIds.value)
		}

		watch(
			() => props.modelValue,
			newVal => {
				// console.log('newval', newVal)
				if (isEqual(newVal, getSelectIds.value)) return
				const newIds = typeof newVal === 'string' ? [newVal] : newVal
				selectItems.value = optionsArray.value.filter(el => newIds.includes(el.id))
				cacheSelectItems.value = [...selectItems.value]
			}
		)

		const handleConfirm = () => {
			cacheSelectItems.value = [...selectItems.value]
			updateModelValue()
			blur()
			emit('confirm', getSelectIds.value)
		}

		const handleCancel = () => {
			if (!isEqual(selectItems.value, cacheSelectItems.value)) {
				selectItems.value = [...cacheSelectItems.value]
				updateModelValue()
			}
			blur()
			emit('cancel', getSelectIds.value)
		}

		const handleClickTrigger = (event: Event) => {
			if (props.disabled) {
				event.preventDefault()
				return
			}
			refTrigger.value.focus()
			selfOpen.value = !selfOpen.value
		}

		const handleClickItem = (event: MouseEvent, el: ItemType): void => {
			refTrigger.value.focus()
			if (el.disabled) {
				event.stopPropagation()
				return
			}
			if (!props.multiple) {
				selectItems.value = [el]
				updateModelValue()
				blur()
				emit('change', getSelectIds.value)
				return
			}
			if (Array.isArray(getSelectIds.value) && !getSelectIds.value.includes(el.id)) {
				if (props.multipleLimit && selectItems.value.length >= props.multipleLimit) return
				selectItems.value.push(el)
			} else {
				const index = selectItems.value.findIndex(item => item.id === el.id)
				selectItems.value.splice(index, 1)
			}
			if (!props.hasConfirm) {
				updateModelValue()
			}
			emit('change', getSelectIds.value)
		}

		const handleClear = (event: MouseEvent) => {
			selectItems.value = [...cacheSelectItems.value]
			updateModelValue()
			emit('clear')
		}

		const handleTagClose = (item: ItemType) => {
			selectItems.value = [...cacheSelectItems.value]
			updateModelValue()
			emit('remove', item)
		}

		const handleCheckBoxClick = (event: MouseEvent, el: ItemType) => {
			event.stopPropagation()
			handleClickItem(event, el)
		}

		onClickOutside(
			target,
			event => {
				blur()
			},
			{ ignore: [refPopup] }
		)

		const { windowStyle } = usePopupStyle(target, { topOffset: 10, align: props.placement })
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
					// console.log('index', index)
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
				getSearchOptions
			}) as unknown as SelectContext
		)

		const selectRender = () => {
			// 获取按钮是Icon 合适对应得Select
			const selectHeaderProps = {
				disabled: props.disabled,
				prefix: props.prefix,
				clearable: props.clearable,
				searchable: props.searchable,
				autoClearSearch: props.autoClearSearch,
				multiple: props.multiple,
				multipleLimit: props.multipleLimit,
				mode: props.mode,
				placeholder: props.placeholder,
				size: props.size,
				maxTagCount: props.maxTagCount,
				maxTagTextLength: props.maxTagTextLength,
				onSearch: onSearchChange,
				onRemove: handleTagClose,
				onClear: handleClear,
				onClick: handleClickTrigger
			}

			const selectHeaderSlots = {
				prefix: slots.prefix,
				clearIcon: slots.clearIcon,
				suffixIcon: slots.suffixIcon
			}

			// 输入框
			const input = (
				<SelectHeader
					ref="trigger"
					v-model={cacheSelectItems.value}
					v-slots={selectHeaderSlots}
					{...selectHeaderProps}
				></SelectHeader>
			)

			// 下拉弹窗
			const option = props.virtual ? (
				<div {...containerProps} style={getVirtualProp.value}>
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
				<section
					ref="content"
					class="m-select-menu-content"
					style={getScrollSizeProp.value}
					isEmpty={getIsEmpty.value}
				>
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
						{selfOpen.value || props.isTree ? (
							<div class="m-select-window" style={{ ...windowStyle, ...getMenuSizeProp.value }} v-show={selfOpen.value || !props.isTree}>
								<div
									ref="popup"
									class="m-select-menu"
									placement={windowStyle.placement}
									size={props.size}
									virtual={props.virtual}
								>
									{slots.panelHeader?.()}
									{slots.default ? (
										<section
											ref="content"
											class="m-select-menu-content"
											style={getScrollSizeProp.value}
											isEmpty={getIsEmpty.value}
										>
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
							</div>
						) : null}
					</Transition>
				</Teleport>
			)

			// 弹窗的内容
			return (
				<div ref="target">
					{slots.trigger?.() || input}
					{window}
				</div>
			)
		}
		return { selectItems, cacheSelectItems, blur, focus, selectRender, selfOpen, optionsArray }
	},
	render() {
		return this.selectRender()
	}
})
export default Select
