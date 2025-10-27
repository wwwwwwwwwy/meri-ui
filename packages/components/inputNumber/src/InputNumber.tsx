import { h, computed, defineComponent, ref, inject, watch, nextTick, Ref } from 'vue'
import props from './InputNumberProps'
import { MIcon } from '../../icon'
import { MButton } from '../../button'
import * as components from 'meri-icon'
import 'meri-icon/lib/style.css'
import { FormItemContextKey } from '../../utils/injectionKey'
import { toNumber } from 'lodash'
import { ButtonType } from '../../button/src/ButtonProps'
import { Size } from '../../utils/types'
import Tips from '../../popover/src/Popover'
import { useEventListener, templateRef } from '@vueuse/core'
const InputNumber = defineComponent({
	name: 'InputNumber',
	props,
	emits: ['change', 'blur', 'focus', 'update:modelValue'],
	setup(props, { slots, attrs, emit }) {
		const FormItemContext = inject(FormItemContextKey, undefined)
		/**
		 * 小数点后面保留第 n 位
		 *
		 * @param x 做近似处理的数
		 * @param n 小数点后第 n 位
		 * @returns 近似处理后的数
		 */
		const fomatFloat = function (value: any, n: number) {
			if (value === '' || value === null || typeof value === 'undefined') {
				return value
			}
			if (n+'') {
				// const f = Math.round(value * Math.pow(10, n)) / Math.pow(10, n)
				const factor = Math.pow(10, n);
				// 对数字进行四舍五入
    			const f =  Math.round(Number(value) * factor) / factor;
				// 将数字转换为字符串
				let s = f.toString()
				// 如果需要自动补0
				if (props.autoFill) {
					const rs = s.indexOf('.')
					if (rs < 0 && n > 0) {
						s += '.'
					}
					for (let i = s.length - s.indexOf('.'); i <= n; i++) {
						s += '0'
					}	
				}	

				return s
			}
			console.log('结果',value)
			return value
		}
		const inputRef = templateRef<HTMLElement>('inputRef')
		const actived = ref(props.autofocus)
		const currentValue: any = ref(props.modelValue || props.defaultValue)
		const modelIsNull = computed(() => (data: any) => data === '' || data === null || typeof data === 'undefined')
		if (!modelIsNull.value(props.modelValue)) {
			currentValue.value = fomatFloat(props.modelValue, props.precision) + ''
		} else if (!modelIsNull.value(props.defaultValue)) {
			currentValue.value = fomatFloat(props.defaultValue, props.precision) + ''
		}
		nextTick(() => {
			if (props.autofocus && !props.disabled) inputRef.value?.focus()
		})
		watch(
			() => [props.modelValue, props.defaultValue, props.precision],
			() => {
				if (!modelIsNull.value(props.modelValue)) {
					currentValue.value = props.modelValue + ''
				} else if (!modelIsNull.value(props.defaultValue)) {
					currentValue.value = props.defaultValue + ''
				} else {
					currentValue.value = ''
				}
			}
		)
		watch(
			() => [props.max, props.min, props.precision],
			() => {
				handelValue(true, true)
			}
		)
		if (typeof props.precision !== 'undefined') {
			if (props.precision > 0 && new RegExp('^[0-9]*[1-9][0-9]*$').test(String(props.precision))) {
				if (typeof currentValue.value === 'number') {
					if (parseInt(currentValue.value, 10) === currentValue.value) {
						currentValue.value = currentValue.value
					} else {
						currentValue.value =
							currentValue.value == 0 ? 0 : fomatFloat(currentValue.value, props.precision)
					}
				}
			} else if (props.precision != 0 && !new RegExp('^[0-9]*[1-9][0-9]*$').test(String(props.precision))) {
				console.error('精度需要输入正整数')
			}
		}
		const classVars = computed(() => [
			props.controls != 'operatorIcon' && 'm-input-number',
			props.controls == 'operatorIcon' && 'm-input-number-i',
			props.controls,
			actived.value && 'actived',
			props.disabled && 'disabled',
			props.errorText.trim() !== '' && 'error'
		])
		const styleVars = computed(() => {
			let textAlignVar = props.textAlign
			if (!props.textAlign && props.controls === 'operator') textAlignVar = 'center'
			return {
				'--width': isPercentage(props.width),
				'--text-align': textAlignVar,
				height: props.size == 'large' ? '40px' : '32px'
			}
		})
		const rightButtonClass = computed(() => [
			props.controls == 'rightButton' && 'm-input-number-rightButton',
			props.controls,
			props.errorText.trim() !== '' && 'error',
			props.disabled && 'disabled',
			!slots.suffix && 'no-suffix'
		])
		const iconBoxClass = computed(() => [
			(props.controls == 'operator' || props.controls == 'normal') && 'm-input-number-box',
			props.controls,
			props.errorText.trim() !== '' && 'error'
		])
		//class的计算
		const leftControlsClass = computed(() => [
			props.controls != 'operatorIcon' && 'm-input-number-icon m-input-number-icon-left',
			props.controls == 'operatorIcon' && 'm-input-number-i-icon m-input-number-i-icon-left',
			(props.disabled || currentValue.value <= props.min) && 'disabled'
		])
		const rightControlsClass = computed(() => [
			props.controls != 'operatorIcon' && 'm-input-number-icon m-input-number-icon-right',
			props.controls == 'operatorIcon' && 'm-input-number-i-icon m-input-number-i-icon-right',
			(props.disabled || currentValue.value >= props.max) && 'disabled'
		])
		const leftDisable = computed(() => props.disabled || currentValue.value <= props.min)
		const rightDisable = computed(() => props.disabled || currentValue.value >= props.max)
		// 输入框焦点变化
		const onFocuChange = () => {
			actived.value = !actived.value
		}
		// 处理值
		const handelValue = (isCheckedFormItemContext = true, type?: boolean) => {
			let value: string | number = ''
			if (isNull.value) {
				value = currentValue.value
			} else {
				if (type) {
					value = handelCurrentValue(currentValue.value)
				} else {
					value = currentValue.value
				}
			}
			// 输入过程中不进行数字相关的计算避免将过程中的文字进行转换
			emit('update:modelValue', isNull.value ? value : toNumber(value))
			// 计算后真实的数字值
			// if (isNull.value) {
			// 	emit('update:modelValue', value)
			// } else {
			// 	const numberOfValue = toNumber(value)
			// 	if (numberOfValue.toString() == value) {
			// 		// 转换后的数字和输入的匹配后进行回调
			// 		emit('update:modelValue', numberOfValue)
			// 	}
			// }

			if (isCheckedFormItemContext) {
				nextTick(() => {
					FormItemContext && FormItemContext?.validate('change').catch(() => {})
				})
			} else {
				currentValue.value = value
			}
			emit('change', value)
		}
		// 失焦
		const onBlur = (event: Event) => {
			// 如果输入的非数字（--,++等）
			if (props.disabled) return
			currentValue.value = currentValue.value || currentValue.value === 0 ? Number(currentValue.value) : null
			if (typeof currentValue.value !== 'number' && Number(currentValue.value) === 0) {
				;(event.target as HTMLInputElement).value = ''
			}
			//处理精度
			// handelPrecision()
			handelValue(false, true)
			emit('blur', event)
			nextTick(() => {
				FormItemContext && FormItemContext?.validate('blur').catch(() => {})
			})
		}
		// 获取焦点
		const onFocus = (event: Event) => {
			emit('focus', event)
		}
		// 输入事件
		const onInput = (event: Event) => {
			const value = (event.target as HTMLInputElement)?.value
			currentValue.value = value
			handelValue(true, false)
		}
		// change
		const onChange = (event: Event) => {
			const value = (event.target as HTMLInputElement)?.value
			currentValue.value = value
			handelValue(true, false)
		}
		// 操作-- 鼠标按下
		let mouseTime: any
		const onMousedown = (opreate: string) => {
			opreateValue(opreate)
			mouseTime = setTimeout(() => {
				mouseTime = setInterval(() => {
					opreateValue(opreate)
				}, 200)
			}, 500)
		}
		// 操作-- 鼠标抬起
		const onMouseup = () => {
			clearInterval(mouseTime) //清除setInterval的时间
		}

		const plus = (num1: number, num2: number) => {
			let r1, r2, m
			try {
				r1 = num1.toString().split('.')[1].length
			} catch (e) {
				r1 = 0
			}
			try {
				r2 = num2.toString().split('.')[1].length
			} catch (e) {
				r2 = 0
			}
			m = Math.pow(10, Math.max(r1, r2))
			return (num1 * m + num2 * m) / m
		}
		const subtract = (num1: number, num2: number) => {
			let r1, r2, m, n
			try {
				r1 = num1.toString().split('.')[1].length
			} catch (e) {
				r1 = 0
			}
			try {
				r2 = num2.toString().split('.')[1].length
			} catch (e) {
				r2 = 0
			}
			m = Math.pow(10, Math.max(r1, r2))
			n = r1 >= r2 ? r1 : r2
			return ((num1 * m - num2 * m) / m).toFixed(n)
		}
		// 操作数据
		const opreateValue = (opreate: string) => {
			if (props.disabled) return
			if (typeof currentValue.value !== 'number') currentValue.value = Number(currentValue.value)

			if (!currentValue.value && currentValue.value !== 0) {
				currentValue.value = props.step
			} else if (opreate === '+') {
				currentValue.value = plus(currentValue.value, props.step)
			} else if (opreate === '-') {
				currentValue.value = subtract(currentValue.value, props.step)
			}
			currentValue.value = fomatFloat(currentValue.value, props.precision)
			// 解决计算精度问题
			handelValue(true, true)
		}
		const isNull = computed(
			() => currentValue.value === '' || currentValue.value === null || typeof currentValue.value === 'undefined'
		)
		function handelCurrentValue(value: string | number) {
			currentValue.value > props.max ? (currentValue.value = props.max) : null
			currentValue.value < props.min ? (currentValue.value = props.min) : null
			if (typeof props.precision !== 'undefined') {
				// value = Number(currentValue.value).toFixed(props.precision)
				value = fomatFloat(Number(currentValue.value), props.precision)
			} else {
				value = Number(currentValue.value)
			}
			return value
		}
		handelValue(false, true)

		// 组件宽度计算函数
		const isPercentage = (value: string | number) => {
			if (typeof value === 'string') {
				if (value.endsWith('%')) {
					return value
				} else if (value.endsWith('px')) {
					return value
				}
				return value + 'px'
			} else if (typeof value === 'number') {
				return value + 'px'
			}
		}

		// tips提示
		const useIsShowTips = (target: Ref<HTMLElement>, isAuto = true): Ref<boolean> => {
			const isShowTips = ref(false)
			useEventListener(target, 'mouseenter', evt => {
				if (currentValue.value) {
					isShowTips.value = isAuto ? target.value?.scrollWidth - 2 > target.value?.clientWidth : true
				}
			})
			useEventListener(target, 'mouseleave', evt => {
				isShowTips.value = false
			})
			return isShowTips
		}

		const content = () => {
			if (isNull.value) {
				isSingleTips.value = false
			}
			let tipsNum = fomatFloat(currentValue.value, props.precision)
			return slots.default?.() || <span>{tipsNum}</span>
		}

		const single = templateRef<HTMLElement>('inputRef', null)
		const isSingleTips = useIsShowTips(single)
		return () => {
			// 带数字输入框的后插槽内容
			let suffixText
			let input = null
			if (slots.suffix) {
				suffixText = <div class="suffix-text">{slots.suffix()}</div>
			}
			//前缀文字
			let prefix
			if (props.prefix) {
				prefix = <span class="m-input-number-prefix">{props.prefix}</span>
			}
			//后缀文字
			let suffix
			if (props.suffix) {
				suffix = <span class="m-input-number-suffix">{props.suffix}</span>
			}

			// tips提示
			input = (
				<Tips
					v-slots={{ content }}
					trigger="manually"
					style="padding:8px;"
					isOpen={isSingleTips.value as Boolean}
					placement="top"
					theme="dark"
					showArrow={false}
				>
					<input
						// ref={inputRef}
						title=""
						ref="inputRef"
						type="number"
						class="inputInner"
						min={props.min}
						max={props.max}
						value={currentValue.value}
						autofocus={props.autofocus}
						readonly={props.disabled}
						placeholder={props.placeholder}
						onFocusin={onFocuChange}
						onFocusout={onFocuChange}
						onBlur={onBlur}
						onFocus={onFocus}
						onInput={onInput}
						onChange={onChange}
						onWheel={e => e.preventDefault()}
					></input>
				</Tips>
			)
			//提示信息
			const message = props.errorText.trim() !== '' ? <span class="m-input-tips">{props.errorText}</span> : ''
			let last = null
			const IconMeriActionAdd = components['IconMeriActionAdd']
			const IconMeriActionMinus = components['IconMeriActionMinus']
			if (props.controls == 'operatorIcon') {
				last = (
					<div class={classVars.value as any} style={styleVars.value as any}>
						{
							<span
								class={leftControlsClass.value as any}
								onMousedown={() => onMousedown('-')}
								onMouseup={onMouseup}
								onMousemove={onMouseup}
							>
								<MButton
									type={ButtonType.icon}
									icon-size={13}
									icon="IconMeriActionMinus"
									size={Size.small}
									hoverColor="'#E8ECF0'"
									disabled={leftDisable.value ? true : false}
								></MButton>
							</span>
						}
						{prefix}
						<div class="m-input-number-i-box">{input}</div>
						{suffix}
						{
							<span
								class={rightControlsClass.value as any}
								onMousedown={() => onMousedown('+')}
								onMouseup={onMouseup}
								onMousemove={onMouseup}
							>
								<MButton
									type={ButtonType.icon}
									icon-size={13}
									icon="IconMeriActionAdd"
									size={Size.small}
									hoverColor="'#E8ECF0'"
									disabled={rightDisable.value ? true : false}
								></MButton>
							</span>
						}
						{message}
					</div>
				)
			} else if (props.controls == 'rightButton') {
				last = (
					<div class={classVars.value as any} style={styleVars.value as any}>
						<div class={rightButtonClass.value as any}>{input}</div>
						{suffixText}
						{message}
					</div>
				)
			} else {
				last = (
					<div class={classVars.value as any} style={styleVars.value as any}>
						{props.controls !== 'normal' ? (
							<span
								class={leftControlsClass.value as any}
								onMousedown={() => onMousedown('-')}
								onMouseup={onMouseup}
								onMousemove={onMouseup}
							>
								{/* <MIcon type={props.controls === 'operator' ? "IconBasicMinus" : "IconTreeOpen"}></MIcon> */}
								<IconMeriActionMinus
									size={13}
									color={leftDisable.value ? '#C4C9CF' : '#1B2129'}
									hoverColor={leftDisable.value ? '#C4C9CF' : '#246FE5'}
								></IconMeriActionMinus>
							</span>
						) : (
							''
						)}
						{prefix}
						<div class={iconBoxClass.value as any}>{input}</div>
						{suffix}
						{props.controls !== 'normal' ? (
							<span
								class={rightControlsClass.value as any}
								onMousedown={() => onMousedown('+')}
								onMouseup={onMouseup}
								onMousemove={onMouseup}
							>
								{/* <MIcon type={props.controls === 'operator' ? "IconBasicPlus" : "IconUp"}></MIcon> */}
								<IconMeriActionAdd
									size={13}
									color={rightDisable.value ? '#C4C9CF' : '#1B2129'}
									hoverColor={rightDisable.value ? '#C4C9CF' : '#246FE5'}
								></IconMeriActionAdd>
							</span>
						) : (
							''
						)}
						{message}
					</div>
				)
			}

			return last
		}
	}
})

export default InputNumber
