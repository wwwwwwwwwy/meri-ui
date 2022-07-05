import { Item } from './../../utils/types'
import type { InjectionKey, Ref } from 'vue'

interface SelectGroupContext {
	disabled: boolean
}

export interface QueryChangeCtx {
	query: string
}

export interface SelectContext {
	props: {
		multiple?: boolean
		multipleLimit?: number
		modelValue?: string | number | unknown | unknown[]
	}
	searchVal: string
	getSelectIds: string | string[]
	handleClickItem(event: MouseEvent, el: Item): void
	handleCheckBoxClick(event: MouseEvent, el: Item): void
	// TODO:  待删除
	queryChange: Ref<QueryChangeCtx>
	groupQueryChange: Ref<string>
	selectWrapper: HTMLElement
	cachedOptions: Map<any, any>
	hoverIndex: number
	optionsCount: number
	filteredOptionsCount: number
	options: Map<any, any>
	optionsArray: any[]
	selected: any | any[]
	setSelected(): void
	onOptionCreate(vm: SelectOptionProxy): void
	onOptionDestroy(key: number | string | Record<string, any>): void
	handleOptionSelect(vm: unknown, byClick: boolean): void
}

// For individual build sharing injection key, we had to make `Symbol` to string
export const selectGroupKey = 'MSelectGroup' as unknown as InjectionKey<SelectGroupContext>

export const selectKey = 'MSelect' as unknown as InjectionKey<SelectContext>

export interface SelectOptionProxy {
	value: string | number | Record<string, string>
	label: string | number
	created: boolean
	disabled: boolean
	currentLabel: string
	itemSelected: boolean
	isDisabled: boolean
	select: SelectContext
	hoverItem: () => void
	visible: boolean
	hover: boolean
	selectOptionClick: () => void
}
