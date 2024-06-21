import { InjectionKey } from 'vue'

import type { FormItemContext } from '../formItem/src/form-item-types'
import type { FormContext } from '../form/src/form-types'
import { PopoverContext } from '../popover/src/popover-types'

export const FormContextKey: InjectionKey<FormContext> = 'Form' as unknown as InjectionKey<FormContext>
export const FormItemContextKey: InjectionKey<FormItemContext> = 'FormItem' as unknown as InjectionKey<FormItemContext>
export const PopoverKey: InjectionKey<PopoverContext> = 'Popover' as unknown as InjectionKey<PopoverContext>
