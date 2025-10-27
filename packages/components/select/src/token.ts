import { isString } from '@vue/shared'
import type { InjectionKey, Ref } from 'vue'

interface SelectGroupContext {
	disabled: boolean
}
export type ItemType = {
	id?: string | number
	name?: string
	disabled?: boolean
	html?: string
	[key: string]: any
}

export interface SelectContext {
	props: {
		multiple?: boolean
		multipleLimit?: number
		modelValue?: string | number | unknown | unknown[]
		valueKey: string
		labelKey: string
	}
	searchVal: string
	getSelectIds: string | (string | number)[]
	getSelectIdsArray: (string | number)[]
	optionsArray: ItemType[]
	getSearchOptions: ItemType[]
	handleClickItem(event: MouseEvent, el: ItemType): void
	handleCheckBoxClick(event: MouseEvent, el: ItemType): void
	setCacheOptions(el: ItemType): void
	removeCacheOptions(el: ItemType): void
}

// 在外界通过 ref 获取组件实例 请使用这个类型
export interface SelectExpose {
	selectItems: ItemType[]
	cacheSelectItems: ItemType[]
	selfOpen: Ref<boolean>
	optionsArray: ItemType[]
	blur: () => void
	focus: () => void
	scrollToPos: (top: number) => void
	setScrollTop(top: number): void
	update(): void
}

export interface ScrollBarExpose {
	setScrollTop(top: number): void
	update(): void
}

export interface SearchExpose {
	clearInp(): void
}

// For individual build sharing injection key, we had to make `Symbol` to string
export const selectGroupKey = 'MSelectGroup' as unknown as InjectionKey<SelectGroupContext>

export const selectKey = 'MSelect' as unknown as InjectionKey<SelectContext>
