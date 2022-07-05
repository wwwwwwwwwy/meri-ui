/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-05 18:08:04
 * @Description: option组件
 */
import { h, computed, defineComponent, PropType, inject, toRefs } from 'vue'
import { selectKey } from './token'
import { isNil } from 'lodash'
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

		const handleClickOption = (event: MouseEvent): void => {
			select.handleClickItem(event, { id: props.value, name: props.label, disabled: props.disabled })
		}

		const handleCheckBoxClick = (event: MouseEvent): void => {
			select.handleCheckBoxClick(event, { id: props.value, name: props.label, disabled: props.disabled })
		}

		return () => (
			<span
				class="m-select-menu-item"
				checked={getIsCheck.value}
				selected={getIsSelect.value}
				disabled={props.disabled || false}
				onClick={event => {
					handleClickOption(event)
				}}
			>
				{slots.default?.()}
				{!slots.default && select.props.multiple ? (
					<Checkbox
						modelValue={getIsCheck.value}
						disabled={props.disabled}
						onClick={(value, event) => {
							handleCheckBoxClick(event)
						}}
					></Checkbox>
				) : null}
				{!slots.default ? (
					<span v-html={props.html || props.label || props.value} class="m-select-menu-item-name"></span>
				) : null}
			</span>
		)
	}
})

export default Option
