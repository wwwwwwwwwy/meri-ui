import { Values } from 'async-validator'
import { computed, ComputedRef, defineComponent, h, onMounted, provide, reactive, toRefs } from 'vue'
import { FormItemContext } from '../../form-item/src/form-item-types'
import { FormContext, FormContextKey, formProps } from './form-types'

const FORMClASSBEM = 'm-form' // 组件公共的class
function bem(classStr?: string,) {
	if (classStr) {
		return FORMClASSBEM + '__' + classStr
	} else {
		return FORMClASSBEM
	}
}
export default defineComponent({
	name: 'Form',
	props: formProps,
	setup(props, { slots, expose }) {
		const formClass: ComputedRef<string[]> = computed(() => {
			return [bem(), bem('label-' + props.labelPosition)]
		})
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
			console.log(errors);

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
		const fields: FormItemContext[] = [] // 子级的容器
		const addField: FormContext['addField'] = context => {
			fields.push(context)
		}
		const context: FormContext = reactive({ ...toRefs(props), addField })
		provide(FormContextKey, context)
		expose({ validate })
		onMounted(() => {
			console.log(fields)
		})
		return () => <form class={formClass.value}>{slots.default?.()}</form>
	}
})
