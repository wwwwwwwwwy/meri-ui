/*
 * @Descripttion: option组件
 * @Author: yuanxiongfeng
 * @Date: 2022-07-11 18:03:09
 * @LastEditors: 高铭 gaoming@persagy.com
 * @LastEditTime: 2025-02-12
 */

import { h, computed, defineComponent, inject, ref, onBeforeMount, onMounted, onBeforeUnmount } from 'vue'
import { selectKey } from './token'
import type { SelectContext } from './token'
import Checkbox from '../../checkbox/src/Checkbox'
import { State } from '../../checkbox/src/CheckboxProps'
import { optionProps, optionEmits } from './OptionProps'
import { templateRef } from '@vueuse/core'
import Tips from '../../popover/src/Popover'
import { useIsShowTips } from './useIsShowTips'
import MScrollbar from '../../scrollbar'

const Option = defineComponent({
	name: 'Option',
	props: optionProps,
	emits: optionEmits,
	setup(props, { slots }) {
		const select = inject(selectKey) as SelectContext

		const content = templateRef<HTMLElement>('content', null)

		const isShowTip = useIsShowTips(content)

		const itemData = computed(() => {
			return {
				[select.props.valueKey]: props.value,
				[select.props.labelKey]: props.label || props.value.toString(),
				disabled: props.disabled,
				html: props.html
			}
		})

		const getIsSelect = computed((): boolean => {
			const id = props.value
			if (id === '') return false
			if (select.props.multiple || select.searchVal) return false
			return select.getSelectIdsArray.includes(id)
		})

		const getIsCheck = computed((): State => {
			const id = props.value
			return select.getSelectIdsArray.includes(id) ? State.checked : State.uncheck
		})

		const getIsShow = computed((): boolean => {
			if (props.notRequiredFilter) return true
			const index = select.getSearchOptions.findIndex(el => el[select.props.valueKey] === props.value)
			return index !== -1
		})

		const getHtml = computed((): string => {
			if (props.notRequiredFilter) return props.html || ''
			const item = select.getSearchOptions.find(el => el[select.props.valueKey] === props.value)
			return item?.html || ''
		})

		const handleClickOption = (event: MouseEvent): void => {
			// debugger
			event.stopPropagation()
			select.handleClickItem(event, itemData.value)
		}

		const handleCheckBoxClick = (event: MouseEvent): void => {
			event.stopPropagation()
			select.handleCheckBoxClick(event, itemData.value)
		}

		onBeforeMount(() => {
			if (!props.notRequiredFilter) {
				select.setCacheOptions(itemData.value)
			}
		})
		onBeforeUnmount(() => {
			if (!props.notRequiredFilter) {
				select.removeCacheOptions(itemData.value)
			}
		})

		const height = computed((): string => {
			if (!props.itemHeight) return '40px'
			return props.itemHeight + 'px'
		})
		return () => {
			const checkBox = (
				<Checkbox
					modelValue={getIsCheck.value}
					disabled={props.disabled}
					onClick={(value, event) => {
						handleCheckBoxClick(event)
					}}
				></Checkbox>
			)

			const slotsRender = (
				<span ref="content" class="m-select-menu-item-name">
					{slots.default?.()}
				</span>
			)

			const normalRender = (
				<span
					ref="content"
					v-html={getHtml.value || props.label || props.value}
					class="m-select-menu-item-name"
				>
					{props.label || props.value}
				</span>
			)

			const contentSlots = () => (
				<div style="max-width: 420px; overflow: auto">
					<MScrollbar maxHeight={480}>
						<div style="word-break:break-all;">
							{slots.default?.() || <span>{itemData.value[select.props.labelKey]}</span>}
						</div>
					</MScrollbar>
				</div>
			)

			const tips = (
				<Tips
					v-slots={{ content: contentSlots }}
					trigger="manually"
					style="padding:8px;"
					isOpen={isShowTip.value}
					placement="top"
					theme="darkTransparent"
					showArrow={false}
				>
					{slots.default ? slotsRender : normalRender}
				</Tips>
			)
			const item = (
				<span
					v-show={getIsShow.value}
					class="m-select-menu-item"
					style={{ height:height.value }}
					data-checked={getIsCheck.value}
					data-selected={getIsSelect.value}
					data-disabled={props.disabled || false}
					onClick={(event: MouseEvent) => {
						handleClickOption(event)
					}}
				>
					{select.props.multiple ? checkBox : null}
					{tips}
				</span>
			)
			return item
		}
	}
})

export default Option
