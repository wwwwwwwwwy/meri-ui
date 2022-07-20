import { Item } from '../../utils/types'
import type { InjectionKey, Ref } from 'vue'

interface SelectGroupContext {
	disabled: boolean
}
export type ItemType = Item & { html?: string; showName?: string }

export interface SelectContext {
	props: {
		multiple?: boolean
		multipleLimit?: number
		modelValue?: string | number | unknown | unknown[]
	}
	searchVal: string
	getSelectIds: string | string[]
	getSelectIdsArray: string[]
	optionsArray: Item[]
	getSearchOptions: ItemType[]
	handleClickItem(event: MouseEvent, el: Item): void
	handleCheckBoxClick(event: MouseEvent, el: Item): void
	setCacheOptions(el: Item): void
}

// For individual build sharing injection key, we had to make `Symbol` to string
export const selectGroupKey = 'MSelectGroup' as unknown as InjectionKey<SelectGroupContext>

export const selectKey = 'MSelect' as unknown as InjectionKey<SelectContext>
