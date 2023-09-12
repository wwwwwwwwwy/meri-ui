import {
	computed,
	ComputedRef,
	defineComponent,
	h,
	inject,
	nextTick,
	onBeforeUnmount,
	onMounted,
	provide,
	reactive,
	ref,
	toRefs
} from 'vue'
import { FormContextKey, FormItemContextKey } from '../../utils/injectionKey'
import { FormItemContext, formItemProps, FormItemValidateState, FormItemRule, Arrayable } from './form-item-types'
import AsyncValidator, { Values } from 'async-validator'
import { clone, isNumber, isString, uniqueId } from 'lodash'
import Popover from '../../popover'
import dayjs from 'dayjs'
const FORMITEMClASSBEM = 'm-form-item' // 组件公共的class
function bem(classStr?: string) {
	if (classStr) {
		return FORMITEMClASSBEM + '__' + classStr
	} else {
		return FORMITEMClASSBEM
	}
}
/**
 * @description: 对象转换为数组
 * @param {Arrayable} rules
 * @return {*}
 */
const converArray = (rules: Arrayable<FormItemRule> | undefined): FormItemRule[] => {
	return rules ? (Array.isArray(rules) ? rules : [rules]) : []
}
let initialValue: any = undefined
export default defineComponent({
	name: 'FormItem',
	props: formItemProps,
	emits: ['validateHandle'],
	setup(props, { slots, expose, emit }) {
		const Form = inject(FormContextKey, undefined)
		const setClearValidate = ref(false)
		const validateState = ref<FormItemValidateState>('') // 检验状态
		const validateMessage = ref<string>('')
		const labelWidth = ref<string>(props.labelWidth || Form?.labelWidth!) // Label的宽度 默认为form-item本身的props内的
		const errorUsePopover = ref<boolean>(
			typeof props.errorUsePopover !== 'undefined' ? props.errorUsePopover : Form?.errorUsePopover!
		)
		const formItemClassComputed: ComputedRef<string[]> = computed(() => {
			return [bem(), validateState.value ? 'is-' + validateState.value : '']
		})
		const showMessage = computed(() => {
			if (props.showMessage === false) {
				return false
			} else {
				if (Form?.showMessage === false) {
					return false
				}
				return true
			}
		})
		const _rules: ComputedRef<FormItemRule[]> = computed(() => {
			const selfRules: FormItemRule[] = converArray(props.rules)
			const formRules: Arrayable<FormItemRule> | undefined = Form?.rules
			if (formRules && propString.value) {
				const tempRules = formRules[propString.value]
				if (tempRules) {
					selfRules.push(...converArray(tempRules))
				}
			}

			return selfRules
		})

		const propString = computed(() => {
			if (!props.prop) return ''
			return isString(props.prop) ? props.prop : props.prop.join('.')
		})

		const fieldValue = computed(() => {
			const model = Form?.model

			if (!model || !propString.value) {
				if (props.itemModel !== undefined) {
					return props.itemModel
				}
				return
			}
			const value = props.itemModel !== undefined ? props.itemModel : model[propString.value]
			return value
		})

		const isRequired = computed(() => _rules.value.some(rule => rule.required))

		const contentStyle = computed(() => {
			if (Form?.labelPosition === 'top' || Form?.inline) {
				return {}
			}
			return labelRender() ? {} : { 'margin-left': labelWidth.value }
		})

		const setFormItemState = (state: FormItemValidateState) => {
			validateState.value = state
		}

		const clearValidate: FormItemContext['clearValidate'] = () => {
			setClearValidate.value = true
			validateMessage.value = ''
			setFormItemState('')
		}

		/**
		 * @description: 校验方法
		 * @param {*} trigger
		 * @param {*} callback
		 * @return {*}
		 */
		const validate: FormItemContext['validate'] = async (trigger, callback?) => {
			if (setClearValidate.value) {
				setClearValidate.value = false
				return
			}
			// 拿到触发的时机，校验是否调用callback或者调用promise.then方法
			const rules = getRuleFiltered(trigger)
			// 获取校验的属性
			const modelName = propString.value
			if (modelName && rules.length != 0) {
				const validator = new AsyncValidator({
					[modelName]: rules
				})
				return validator
					.validate({ [modelName]: fieldValue.value }, { firstFields: true })
					.then(() => {
						onValidationSuccessHandle()
					})
					.catch(error => {
						const { errors } = error
						const errorMsg = errors ? errors[0].message : ''
						console.log(6666);
						onValidationFailedHandle(errorMsg)
						return Promise.reject(error)
					})
			}
		}
		/**
		 * @description: 过滤校验方式
		 * @param {string} trigger
		 * @return {*}
		 */
		const getRuleFiltered = (trigger: string) => {
			const rules = _rules.value
			return rules.filter(rule => {
				if (!rule.trigger || !trigger) return true //这两种情况下意味着无论如何都要校验（用户没有传递校验方式没有子元素没有传触发方式）
				if (Array.isArray(rule.trigger)) {
					return rule.trigger.includes(trigger)
				} else {
					return rule.trigger === trigger
				}
			})
		}

		const onValidationSuccessHandle = () => {
			setFormItemState('success')
			validateMessage.value = ''
			emit('validateHandle', true)
		}

		const onValidationFailedHandle = (errorMsg: string) => {
			setFormItemState('error')
			validateMessage.value = errorMsg
			emit('validateHandle', false)
		}

		onMounted(() => {
			Form?.addField(context)
			initialValue = clone(Form?.model)
		})
		// 组件卸载时清空检验项
		onBeforeUnmount(() =>{
			Form?.delField(context.id)
		})
		const requireAsteriskPosition = computed(() => props.requireAsteriskPosition || Form?.requireAsteriskPosition)
		const labelRender = () => {
			return slots.label?.() || props.label ? (
				<label class={bem('label')} style={{ width: labelWidth.value }}>
					{isRequired.value && requireAsteriskPosition.value === undefined && (
						<span class={[bem('label-required'), bem('label-required-left')]}>*</span>
					)}
					{isRequired.value && requireAsteriskPosition.value === 'left' && (
						<span class={[bem('label-required'), bem('label-required-left')]}>*</span>
					)}
					{slots.label?.({ label: props.label }) || props.label}
					{isRequired.value && requireAsteriskPosition.value === 'right' && (
						<span class={[bem('label-required'), bem('label-required-right')]}>*</span>
					)}
				</label>
			) : (
				''
			)
		}
		const error = () => {
			return !errorUsePopover.value ? (
				<div class={[bem('error')]}>
					{slots.error?.({ error: validateMessage.value }) || validateMessage.value}
				</div>
			) : (
				''
			)
		}
		const defaultContent = () => {
			const popoverProps: any = {
				trigger: props.popoverTrigger,
				style: {
					'--m-popover-border': '1px solid var(--red-500)',
					'--m-popover-arrow-border': '1px solid var(--red-500)',
					'--m-popover-padding': '8px 12px',
					'--m-popover-bg-color': '#FEF2F1',
					'--m-popover-color': 'var(--red-500)'
				}
			}
			if (props.popoverTrigger === 'manually') {
				popoverProps.isOpen = validateMessage.value ? true : false
			}
			if (errorUsePopover.value) {
				return showMessage.value ? (
					<Popover {...popoverProps}>
						{{
							default: () => slots.default?.(),
							content: () => slots.error?.({ error: validateMessage.value }) || validateMessage.value
						}}
					</Popover>
				) : (
					slots.default?.()
				)
			}
			return slots.default?.()
		}
		const FormItem = ref<HTMLDivElement>()
		const context: FormItemContext = reactive({
			...toRefs(props),
			validate,
			clearValidate,
			FormItem,
			id: uniqueId('form-item-') + '-' + Date.now()
		})
		provide(FormItemContextKey, context)
		expose({ validate, clearValidate })
		return () => (
			<div class={formItemClassComputed.value} ref={FormItem}>
				{labelRender()}
				<div class={bem('content')} style={contentStyle.value}>
					{defaultContent()}
					{showMessage.value ? error() : ''}
				</div>
			</div>
		)
	}
})
