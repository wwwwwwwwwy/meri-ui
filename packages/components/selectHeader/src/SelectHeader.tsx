/*
 * @Descripttion: select组件触发器
 * @Author: yuanxiongfeng
 * @Date: 2023-06-13 11:11:48
 * @LastEditors: 高铭 gaoming@persagy.com
 * @LastEditTime: 2024-09-11
 */
import { defineComponent, h, ref, computed, inject, nextTick, watch } from 'vue'
import { templateRef, onClickOutside, useFocus, useElementHover } from '@vueuse/core'
import { selectHeaderProps, selectHeaderEmits, selectHeaderSlots } from './SelectHeaderProps'
import { ItemType, SelectContext, selectKey } from '../../select/src/token'
import { IconMeriComponentCancel, IconMeriComponentArrowDown } from 'meri-icon'
import 'meri-icon/lib/style.css'
import Tag from './Tag'
import Tips from '../../popover/src/Popover'

import { useIsShowTips } from '../../select/src/useIsShowTips'
import MScrollbar from '../../scrollbar'

const SelectHeader = defineComponent({
	name: 'SelectHeader',
	props: selectHeaderProps,
	emits: selectHeaderEmits,
	setup(props, { slots, attrs, emit, expose }) {
		const select = inject(selectKey) as SelectContext
		/* 当前组件 */
		const target = templateRef<HTMLElement>('target', null)

		/* 当前输入框 */
		const refInput = templateRef<HTMLElement | HTMLInputElement>('input', null)

		const isActive = ref(false)
		const { focused } = useFocus(refInput)
		const isHovered = useElementHover(target)

		const focus = () => {
			isActive.value = true
			nextTick(() => {
				focused.value = true
			})
		}

		const blur = () => {
			isActive.value = false
			focused.value = false
			if (props.autoClearSearch && props.searchable) {
				searchVal.value = ''
				emit('search', searchVal.value)
			}
		}

		const searchVal = ref<string>('')

		const onSearchChange = (event: Event) => {
			searchVal.value = (event.target as HTMLInputElement).value
			emit('search', searchVal.value)
		}

		const getPlaceholder = computed(() => {
			if (props.searchable && !props.multiple && getSelectNames.value) return getSelectNames.value as string
			if (isShowValue.value) return ''
			if (props.placeholder) return props.placeholder
			return props.searchable ? '搜索或选择内容' : '请选择'
		})

		const getSelectItems = computed(() => {
			return props.modelValue
		})

		const SelectItems = computed(() => {
			return props.modelValue.map(el => {
				return {
					...el,
					textName: el.showName || el[select.props.labelKey]
				}
			})
		})

		const getSelectNames = computed(() => {
			const names = getSelectItems.value.map(el => el.showName || el[select.props.labelKey])
			return props.multiple ? names : names[0] || ''
		})

		const countSize = (size: string | number): number => {
			let width = 240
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
					width = typeof size === 'number' ? size : 240
					break
			}
			return width
		}

		const getSize = computed(() => {
			return countSize(props.size)
		})

		const getTriggerSizeProp = computed(() => {
			if (props.size === 'auto') {
				return { width: 'auto' }
			}
			return props.mode === 'tags' ? { width: `${getSize.value}px` } : { width: `${getSize.value}px` }
		})

		const updateModelValue = (val: ItemType[]) => {
			emit('update:modelValue', val)
		}

		const single = templateRef<HTMLElement>('single', null)
		const isSingleTips = useIsShowTips(single)

		const isShowValue = computed(() => {
			if (isActive.value && !props.multiple && props.searchable) {
				return false
			}
			return getSelectItems.value && getSelectItems.value.length > 0
		})

		const getIsShowClear = computed(() => {
			return (isShowValue.value && props.clearable && isHovered.value && !props.disabled) || searchVal.value
				? true
				: false
		})

		const getIsShowHover = computed(() => {
			return isHovered.value && !props.disabled && !props.noborder ? true : false
		})

		const getIsShowNoBorderHover = computed(() => {
			return isHovered.value && !props.disabled && props.noborder ? true : false
		})

		const getHideNum = computed(() => {
			return props.maxTagCount ? getSelectNames.value.length - props.maxTagCount : 0
		})

		/* 触发器点击事件 */
		const handleClickTrigger = (event: Event) => {
			if (props.disabled) {
				event.preventDefault()
				emit('click', event)
				return
			}
			focus()
			emit('click', event)
		}

		const handleClear = (event: MouseEvent) => {
			event.stopPropagation()
			if (props.disabled) {
				return
			}
			if (searchVal.value && props.searchable) {
				searchVal.value = ''
				emit('search', searchVal.value)
				return
			}
			updateModelValue([])
			emit('clear')
		}

		const handleTagClose = (event: MouseEvent, index: number) => {
			event.stopPropagation()
			if (props.disabled) {
				return
			}
			const arr = [...getSelectItems.value]
			const item = arr.splice(index, 1)
			updateModelValue(arr)
			emit('remove', item)
		}

		expose({ blur, focus })

		return () => {
			const classNames = ['m-select', props.disabled && 'disabled']

			const selectProps = {
				...attrs,
				'data-disabled': props.disabled,
				'data-mode': props.mode,
				onClick: handleClickTrigger,
				class: classNames,
				style: { '--placeholder-color': props.placeholderColor }
			}

			/* 当前显示选中的内容 */
			const valueRender = (mode: 'multiple' | 'tags' | 'default') => {
				switch (mode) {
					// tag形式展示多选值
					case 'tags': {
						const tags = SelectItems.value
							.slice(0, props.maxTagCount > 0 ? props.maxTagCount : undefined)
							.map((item, index) => {
								return (
									<Tag
										maxTagWidth={props.maxTagWidth}
										maxTagTextLength={props.maxTagTextLength}
										closable={true}
										disabled={props.disabled || item.disabled}
										content={item.textName}
										onClose={(e: MouseEvent) => {
											handleTagClose(e, index)
										}}
										onClick={(e: MouseEvent) => {
											handleClickTrigger(e)
										}}
									></Tag>
								)
							})
						const tipsSlots = {
							content: () => {
								return (
									<div class="m-select-inner-multiple-tips">
										{SelectItems.value.slice(props.maxTagCount).map((item: any, index) => {
											return (
												<Tag closable={false} isShowTip={false}>
													{props.tipsTagHandleName
														? props.tipsTagHandleName?.(
																item.textName,
																index,
																getSelectItems.value
														  )
														: item.textName}
												</Tag>
											)
										})}
									</div>
								)
							},
							default: () => {
								return (
									<span>
										<span class="m-select-tag">
											<span class="m-select-tag-content">+{getHideNum.value}</span>
										</span>
									</span>
								)
							}
						}
						const endTag =
							getHideNum.value > 0?isActive.value?(
								<span>
									<span class="m-select-tag">
										<span class="m-select-tag-content">+{getHideNum.value}</span>
									</span>
								</span>
							):(
								<Tips v-slots={tipsSlots} style="padding:8px;" placement="top" appendTo="body"></Tips>
							) : null
						return (
							<span data-searchable={props.searchable} class="m-select-inner-tags">
								{tags}
								{endTag}
							</span>
						)
					}
					// 多选状态显示,有数字的形式
					case 'multiple': {
						const tipsSlots = {
							content: () => {
								return (
									<div class="m-select-inner-multiple-tips">
										{(getSelectNames.value as unknown as string[]).map((name, index) => {
											return (
												<Tag closable={false} isShowTip={false}>
													{props.tipsTagHandleName
														? props.tipsTagHandleName?.(name, index, getSelectItems.value)
														: name}
												</Tag>
											)
										})}
									</div>
								)
							},
							default: () => {
								return (
									<span data-searchable={props.searchable} class="m-select-inner-multiple">
										已选择
										<span class="m-select-inner-multiple-num">{getSelectItems.value.length}</span>项
									</span>
								)
							}
						}

						return isActive.value?(
							<span data-searchable={props.searchable} class="m-select-inner-multiple">
								已选择
								<span class="m-select-inner-multiple-num">{getSelectItems.value.length}</span>项
							</span>
						):<Tips v-slots={tipsSlots} style="padding:8px;" placement="top"></Tips>
					}
					// 单选状态值显示/默认显示
					default:
						const singleContent = (
							<div style="max-width: 420px; overflow: auto">
								<MScrollbar maxHeight={480}>
									<div style="word-break:break-all;">{getSelectNames.value}</div>
								</MScrollbar>
							</div>
						)
						return isActive.value?(<span
							ref="single"
							data-searchable={props.searchable}
							data-size={props.size}
							class="m-select-inner-value"
							style={props.size === 'auto' ? `max-width: ${props.maxWidth}px` : ''}
						>
							{getSelectNames.value}
						</span>):(
							<Tips
								v-slots={{ content: singleContent }}
								trigger="manually"
								isOpen={isSingleTips.value}
								placement="top"
								style="padding:8px;"
								theme="darkTransparent"
								showArrow={false}
							>
								<span
									ref="single"
									data-searchable={props.searchable}
									data-size={props.size}
									class="m-select-inner-value"
									style={props.size === 'auto' ? `max-width: ${props.maxWidth}px` : ''}
								>
									{getSelectNames.value}
								</span>
							</Tips>
						)
				}
			}
			/*  输入框 */
			const input = (
				<div
					class="m-select-inner"
					style={getTriggerSizeProp.value}
					data-disabled={props.disabled}
					data-size={props.size}
					data-mode={props.mode}
					data-active={isActive.value}
					data-noborder={props.noborder}
					data-hover={getIsShowHover.value}
					data-noborderHover={getIsShowNoBorderHover.value}
				>
					{slots.prefix || props.prefix ? (
						<span class="m-select-inner-prefix">{slots.prefix?.() || props.prefix}</span>
					) : null}
					{isShowValue.value ? valueRender(props.multiple ? props.mode : 'default') : null}
					{props.searchable && !props.disabled ? (
						<input
							ref="input"
							v-show={!isShowValue.value || props.multiple}
							value={searchVal.value || undefined}
							class="m-select-inner-input"
							data-active={isActive.value}
							placeholder={isShowValue.value ? '' : getPlaceholder.value}
							type="text"
							disabled={props.disabled}
							onInput={onSearchChange}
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
				<span class={['m-select-icon', isActive.value ? 'm-select-rotate' : '']}>
					<IconMeriComponentArrowDown></IconMeriComponentArrowDown>
				</span>
			)

			const clearIcon = slots.clearIcon?.() || (
				<span
					class="m-select-icon"
					data-mode="clear"
					onClick={(e: MouseEvent) => {
						handleClear(e)
					}}
				>
					<IconMeriComponentCancel hoverColor={'#246FE5'}></IconMeriComponentCancel>
				</span>
			)

			/* 触发器的渲染 */
			return (
				<div ref="target" {...selectProps}>
					{slots.trigger?.() || input}
					{getIsShowClear.value ? clearIcon : icon}
				</div>
			)
		}
	}
})
export default SelectHeader
