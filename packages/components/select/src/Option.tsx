/*
 * @Descripttion: option组件
 * @Author: yuanxiongfeng
 * @Date: 2022-07-11 18:03:09
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-14 11:55:37
 */

import { h, computed, defineComponent, inject, onBeforeMount } from 'vue'
import { selectKey } from './token'
import type { SelectContext } from './token'
import Checkbox from '../../checkbox/src/Checkbox'
import { State } from '../../checkbox/src/CheckboxProps'
import { optionProps, optionSlots, optionEmits } from './OptionProps'

const Option = defineComponent({
	name: 'Option',
	props: optionProps,
	slots: optionSlots,
	emits: optionEmits,
	setup(props, { slots }) {
		const select = inject(selectKey) as SelectContext

		const itemData = computed(() => {
			return {
				id: props.value,
				name: props.label || props.value,
				disabled: props.disabled,
				html: props.html
			}
		})

		const getIsSelect = computed((): boolean => {
			const id = props.value
			if (id === '') return false
			if (select.props.multiple || select.searchVal) return false
			if (Array.isArray(select.getSelectIds)) {
				return select.getSelectIds.includes(id)
			}
			return select.getSelectIds === id
		})

		const getIsCheck = computed((): State => {
			const id = props.value
			if (Array.isArray(select.getSelectIds)) {
				return select.getSelectIds.includes(id) ? State.checked : State.uncheck
			}
			return State.uncheck
		})

		const getIsShow = computed((): boolean => {
			if (props.notRequiredFilter) return true
			const index = select.getSearchOptions.findIndex(el => el.id === props.value)
			return index !== -1
		})

		const getHtml = computed((): string => {
			if (props.notRequiredFilter) return props.html || ''
			const item = select.getSearchOptions.find(el => el.id === props.value)
			return item?.html || ''
		})

		const handleClickOption = (event: MouseEvent): void => {
			select.handleClickItem(event, itemData.value)
		}

		const handleCheckBoxClick = (event: MouseEvent): void => {
			select.handleCheckBoxClick(event, itemData.value)
		}

		onBeforeMount(() => {
			if (props.notRequiredFilter) return
			select.setCacheOptions(itemData.value)
		})

		return () => {
			const item = (
				<span
					class="m-select-menu-item"
					checked={getIsCheck.value}
					selected={getIsSelect.value}
					disabled={props.disabled || false}
					onClick={(event: MouseEvent) => {
						handleClickOption(event)
					}}
				>
					{select.props.multiple ? (
						<Checkbox
							modelValue={getIsCheck.value}
							disabled={props.disabled}
							onClick={(value, event) => {
								handleCheckBoxClick(event)
							}}
						></Checkbox>
					) : null}
					{slots.default?.()}
					{!slots.default ? (
						<span v-html={getHtml.value || props.label || props.value} class="m-select-menu-item-name">
							{props.label || props.value}
						</span>
					) : null}
				</span>
			)
			return getIsShow.value ? item : null
		}
	}
})

export default Option
