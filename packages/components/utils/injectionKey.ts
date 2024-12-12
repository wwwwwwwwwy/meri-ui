import { InjectionKey } from 'vue'

import type { FormItemContext } from '../formItem/src/form-item-types'
import type { FormContext } from '../form/src/form-types'
import { PopoverContext } from '../popover/src/popover-types'
import { CollapseContext } from '../collapse/src/collapse-types'

export const FormContextKey: InjectionKey<FormContext> = 'Form' as unknown as InjectionKey<FormContext>
export const FormItemContextKey: InjectionKey<FormItemContext> = 'FormItem' as unknown as InjectionKey<FormItemContext>
export const PopoverKey: InjectionKey<PopoverContext> = 'Popover' as unknown as InjectionKey<PopoverContext>
export const CollapseKey: InjectionKey<CollapseContext> = Symbol('Collapse') as unknown as InjectionKey<CollapseContext>
