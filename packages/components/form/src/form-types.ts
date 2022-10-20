import { ExtractPropTypes, InjectionKey, PropType } from 'vue'
import { Arrayable, FormItemContext, FormItemRule } from '../../form-item/src/form-item-types'

export const formProps = {
	model: Object,
	rules: {
		type: Object as PropType<Record<string, Arrayable<FormItemRule>>>
	},
	showMessage: {
		type: Boolean,
		default: true
	},
	labelPosition: {
		type: String,
		default: 'right'
	}
} as const
// Partial => 全部属性选填
export type FormPropsTypes = Partial<ExtractPropTypes<typeof formProps>>
export interface FormContext extends FormPropsTypes {
	addField: (context: FormItemContext) => void // 添加子级
}

export const FormContextKey: InjectionKey<FormContext> = Symbol('Form')

