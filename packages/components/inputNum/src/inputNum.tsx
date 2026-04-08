import { h, computed, defineComponent, ref, inject, watch, nextTick, Ref, CSSProperties } from 'vue'
import props from './InputNumProps'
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
const InputNum = defineComponent({
	name: 'InputNum',
	props,
	emits: ['change', 'blur', 'focus', 'update:modelValue', 'input'],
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
			if (n + '') {
				// const f = Math.round(value * Math.pow(10, n)) / Math.pow(10, n)
				const factor = Math.pow(10, n);
				// 对数字进行四舍五入
				const f = Math.round(Number(value) * factor) / factor;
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
			return value
		}
		/**
		 * 输入框DOM对象
		 */
		const inputRef = templateRef<HTMLElement>('inputRef')
		/**
		 * 输入框是否聚焦
		 */
		const actived = ref(props.autofocus)

		/**
		 * 判断输入框的值是否为数字
		 * @param value 输入框的值
		 * @returns 是否为数字
		 */
		const isNumber = (value: string) => {
			return Number.isFinite(Number(value))
		}


		/**
		 * 更新输入框的值
		 * @param value 输入框的值
		 */
		const updateValue = (value: string, type: 'input' | 'blur' = 'input') => {

			// 返回的值
			let result = value;

			// 如果输入的是数字则进行相关的处理
			if (type === 'blur' && isNumber(value)) {
				let numberValue = Number(result);
				// 如果输入的值大于最大值则返回最大值
				if (numberValue > props.max) {
					numberValue = props.max;
				}
				// 如果输入的值小于最小值则返回最小值
				if (numberValue < props.min) {
					numberValue = props.min;
				}
				// 获取小数点的位数
				const [target, n] = /\.(\d+)/.exec(value) || [];

				if (n && n.length > props.precision) {
					// 针对精度进行处理
					result = precisionValue(numberValue, props.precision, props.precisionMode);
					// 如果处理后的值大于最大值则返回最大值，否则返回处理后的值
					if (Number(result) > props.max) {
						result = props.max.toString();
					}
					if (Number(result) < props.min) {
						result = props.min.toString();
					}
					// 直接 emit 值之后，不会重新出发input值的更新，手动赋值
					if (inputRef.value) {
						(inputRef.value as any).value = result
					}
				} else {
					result = numberValue.toString()
				}
			}

			emit('input', result);
			emit('change', result);
			emit('update:modelValue', result)
		}

		/**
		 * 精度处理
		 * @param value 值
		 * @param precision 精度
		 * @param precisionMode 精度模式
		 * @returns 
		 */
		const precisionValue = (value: number, precision: number, precisionMode: keyof typeof Math) => {
			// 用于计算精度的倍数
			const factor = Math.pow(10, precision);

			// 获取当前数字的有效数字
			let num = value * factor;
			// 根据精度模式进行处理
			switch (precisionMode) {
				case 'floor':
					num = Math.floor(num);
					break;
				case 'ceil':
					num = Math.ceil(num);
					break;
				default:
					num = Math.round(num);
					break;
			}
			const len = num.toString().length;
			// 根据精度保留有效数
			return (num / factor).toPrecision(len);
		}
		/**
		 * 默认聚焦
		 */
		nextTick(() => {
			if (props.autofocus && !props.disabled) inputRef.value?.focus()
		})

		const styleVars = computed(() => {
			let textAlignVar = props.textAlign
			if (!props.textAlign && props.controls === 'operator') textAlignVar = 'center'
			return {
				'--width': isPercentage(props.width),
				'--text-align': textAlignVar,
				height: props.size == 'large' ? '40px' : '32px'
			}
		})

		const leftDisable = computed(() => props.disabled || Number(props.modelValue) <= props.min)
		const rightDisable = computed(() => props.disabled || Number(props.modelValue) >= props.max)
		// 输入框焦点变化
		const onFocuChange = () => {
			actived.value = !actived.value
		}

		// 失焦
		const onBlur = (event: Event) => {
			debugger
			// 如果输入的非数字（--,++等）
			if (props.disabled) return
			const value = (event.target as HTMLInputElement)?.value
			updateValue(value, 'blur')
			emit('blur', event)
			nextTick(() => {
				FormItemContext && FormItemContext?.validate('blur').catch(() => { })
			})
		}
		// 获取焦点
		const onFocus = (event: Event) => {
			emit('focus', event)
		}
		// 输入事件
		const onInput = (event: Event) => {
			const value = (event.target as HTMLInputElement)?.value
			updateValue(value)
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
		// 操作数据
		const opreateValue = (opreate: string) => {
			if (props.disabled) return

			// 如果不是数字则不进行操作
			if (!isNumber(props.modelValue.toString())) return;

			if (opreate === '+') {
				updateValue((Number(props.modelValue) + props.step).toString())
			} else if (opreate === '-') {
				updateValue((Number(props.modelValue) - props.step).toString())
			}
		}
		const isNull = computed(
			() => props.modelValue === '' || props.modelValue === null || typeof props.modelValue === 'undefined'
		)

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
				if (props.modelValue) {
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
			let tipsNum = fomatFloat(props.modelValue, props.precision)
			return slots.default?.() || <span>{tipsNum}</span>
		}

		const single = templateRef<HTMLElement>('inputRef', null)
		const isSingleTips = useIsShowTips(single)
		return () => {
			// 带数字输入框的后插槽内容
			let suffixText
			let input = null


			const style: CSSProperties = {};

			if (props.suffixWidth) {
				style.width = props.suffixWidth + 'px';
			} else {
				style.width = 'auto';
				style.minWidth = '48px';
			}

			if (slots.suffix) {
				suffixText = <div class="suffix-text" style={style}>{slots.suffix()}</div>
			}
			//前缀文字
			let prefix
			if (props.prefix) {
				prefix = <span class="m-input-num-prefix">{props.prefix}</span>
			}
			//后缀文字
			let suffix
			if (props.suffix) {
				suffix = <span class="m-input-num-suffix">{props.suffix}</span>
			}

			// tips提示
			input = (
				<Tips
					v-slots={{ content }}
					trigger="manually"
					style="padding:8px;"
					isOpen={isSingleTips.value as boolean}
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
						value={props.modelValue}
						autofocus={props.autofocus}
						readonly={props.disabled}
						placeholder={props.placeholder}
						onFocusin={onFocuChange}
						onFocusout={onFocuChange}
						onBlur={onBlur}
						onFocus={onFocus}
						onInput={onInput}
						onWheel={e => e.preventDefault()}
					></input>
				</Tips>
			)

			// 控制按钮组件
			const controls = (type: 'left' | 'right') => {

				// 控制方向的样式
				const controlsClass = [
					`m-input-num-icon-${props.controls}`,
					`m-input-num-icon-${props.controls}-${type}`,
					(props.disabled || Number(props.modelValue) <= props.min) && 'disabled'
				]

				// 图标名称
				const iconName = type === 'left' ? 'IconMeriActionMinus' : 'IconMeriActionAdd'
				// 图标组件
				const IconComponent = components[iconName]
				// 图标状态
				const disabled = type === 'left' ? leftDisable.value : rightDisable.value
				return (<span
					class={controlsClass}
					onMousedown={() => onMousedown(type === 'left' ? '-' : '+')}
					onMouseup={onMouseup}
					onMousemove={onMouseup}
				>
					{props.controls == 'operatorIcon' ? <MButton
						type={ButtonType.icon}
						icon-size={13}
						icon={iconName}
						size={Size.small}
						disabled={disabled}
					></MButton> : ''}
					{props.controls == 'operator' ? <IconComponent
						size={13}
						color={disabled ? '#C4C9CF' : '#1B2129'}
						hoverColor={disabled ? '#C4C9CF' : '#246FE5'}
					></IconComponent> : ''}
				</span>)
			}


			//提示信息
			const message = props.errorText.trim() !== '' ? <span class="m-input-tips">{props.errorText}</span> : ''

			const inputBox = () => {
				let classVars: any = [];

				if (props.controls == 'operatorIcon') {
					classVars.push("m-input-num-i-box");
				} else if (props.controls == 'rightButton') {
					classVars.push(...[
						'm-input-num-rightButton',
						props.controls,
						props.errorText.trim() !== '' && 'error',
						props.disabled && 'disabled',
						!slots.suffix && 'no-suffix'
					]);
				} else if (props.controls == 'operator') {
					classVars.push(...[
						(props.controls == 'operator') && 'm-input-num-box',
						props.controls,
						props.errorText.trim() !== '' && 'error'
					]);
				} else if (props.controls == 'normal') {
					classVars.push(...[
						'm-input-num-normal-box',
						props.controls,
						props.errorText.trim() !== '' && 'error'
					]);
				}

				return (
					<div class={classVars}>{input}</div>
				)
			}

			return (
				<div class={[
					'm-input-num',
					`m-input-num-${props.controls}`,
					actived.value && 'actived',
					props.disabled && 'disabled',
					props.errorText.trim() !== '' && 'error'
				]} style={styleVars.value as any}>
					{
						['operatorIcon', 'operator'].includes(props.controls) ? controls('left') : ''
					}
					{
						props.controls !== 'rightButton' ? prefix : ''
					}
					{inputBox()}
					{props.controls == 'rightButton' ? suffixText : ''}

					{
						props.controls !== 'rightButton' ? suffix : ''
					}
					{
						['operatorIcon', 'operator'].includes(props.controls) ? controls('right') : ''
					}
					{message}
				</div>
			)
		}
	}
})

export default InputNum
