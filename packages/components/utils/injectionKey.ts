import { InjectionKey } from 'vue'

import type { FormItemContext } from '../formItem/src/form-item-types'
import type { FormContext } from '../form/src/form-types'

export const FormContextKey: InjectionKey<FormContext> = 'Form' as unknown as InjectionKey<FormContext>
export const FormItemContextKey: InjectionKey<FormItemContext> = 'FormItem' as unknown as InjectionKey<FormItemContext>
