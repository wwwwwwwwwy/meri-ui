import { Values } from 'async-validator'
import { computed, ComputedRef, defineComponent, h, onMounted, provide, reactive, toRefs } from 'vue'
import { Arrayable, FormItemContext } from '../../form-item/src/form-item-types'
import { converArray } from '../../utils/tools'
import { FormContext, FormContextKey, formProps } from './form-types'

const FORMClASSBEM = 'm-form' // 组件公共的class
function bem(classStr?: string) {
	if (classStr) {
		return FORMClASSBEM + '__' + classStr
	} else {
		return FORMClASSBEM
	}
}
const filterFields = (fields: FormItemContext[], props: Arrayable<string>) => {
	const normalized = converArray(props)
	return normalized.length > 0 ? fields.filter(field => field.prop && normalized.includes(field.prop)) : fields
}
export default defineComponent({
	name: 'Form',
	props: formProps,
	setup(props, { slots, expose }) {
		const formClass: ComputedRef<string[]> = computed(() => {
			return [bem(), bem('label-' + props.labelPosition)]
		})

		const fields: FormItemContext[] = [] // 子级的容器
		const addField: FormContext['addField'] = context => {
			fields.push(context)
		}
		// form 校验，在父级中调用所有子级的校验方法
		const validate = async (callback?: (isValid: boolean, fields?: Values) => void) => {
			let errors: Values = {}
			for (const field of fields) {
				try {
					await field.validate('')
				} catch (error) {
					errors = {
						...errors,
						...(error as Values).fields
					}
				}
			}

			if (Object.keys(errors).length === 0) {
				return callback?.(true)
			} else {
				if (callback) {
					callback?.(false, errors)
				} else {
					return Promise.reject(errors)
				}
			}
		}
		// 移除表单项的校验结果。传入待移除的表单项的 prop 属性或者 prop 组成的数组，如不传则移除整个表单的校验结果
		const clearValidate: FormItemContext['clearValidate'] = (props = []) => {
			filterFields(fields, props).forEach(field => field.clearValidate())
		}
		const context: FormContext = reactive({ ...toRefs(props), addField })
		provide(FormContextKey, context)
		expose({ validate, clearValidate })
		return () => <form class={formClass.value}>{slots.default?.()}</form>
	}
})
