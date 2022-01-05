/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2022-01-05 19:44:13
 * @Description: 数字输入框 InputNumber
 */
import { h, computed, defineComponent, ref } from 'vue';
import props from './InputNumberProps';
import { MIcon } from '../../icon';
const InputNumber = defineComponent({
    name: 'InputNumber',
    props,
    emits: ["change", "blur", "focus", "update:modelValue"],
    setup(props, { emit }) {
        const { width, defaultValue, modelValue, autofocus, step, min, max, disabled, placeholder, textAlign, precision, controls, prefix, suffix } = props;
        const actived = ref(autofocus);
        const currentValue: any = ref(defaultValue || modelValue);
        const classVars = computed(() => ['m-input-number', controls, actived.value && 'actived', disabled && 'disabled'])
        const styleVars = computed(() => {
            let textAlignVar = textAlign;
            if (!textAlign && controls === 'operator') textAlignVar = 'center';
            return {
                '--width': width,
                '--text-align': textAlignVar
            }
        });
        const leftControlsClass = computed(() => ["m-input-number-icon m-input-number-icon-left", (disabled || typeof currentValue.value === 'number' && currentValue.value <= min) && 'disabled']);
        const rightControlsClass = computed(() => ["m-input-number-icon m-input-number-icon-right", (disabled || typeof currentValue.value === 'number' && currentValue.value >= max) && 'disabled']);
        const onFocuChange = () => {
            actived.value = !actived.value;
        }
        const onBlur = (event: Event) => {
            emit('blur', event);
        }
        const onFocus = (event: Event) => {
            emit('focus', event);
        }
        const onInput = (event: Event) => {
            const value = (event.target as HTMLInputElement)?.value;
            currentValue.value = value ? Number(value) : null;
            handelValue();
        }
        // 操作数据
        const opreateValue = (opreate: string) => {
            if (disabled) return;
            if (typeof currentValue.value !== 'number') currentValue.value = Number(currentValue.value);
            if (!currentValue.value && currentValue.value !== 0) {
                currentValue.value = step;
            } else if (opreate === '+') {
                currentValue.value += step;
            } else if (opreate === '-') {
                currentValue.value -= step;
            }
            handelValue();
        }
        // 处理值
        const handelValue = () => {
            if (typeof currentValue.value === 'number') {
                currentValue.value > max ? currentValue.value = max : null;
                currentValue.value < min ? currentValue.value = min : null;
                if (precision) currentValue.value = currentValue.value.toFixed(precision);
            }
            emit('update:modelValue', currentValue.value);
            emit('change', currentValue.value);
        }
        handelValue();
        return () => (
            <div class={classVars.value as any} style={styleVars.value as any}>
                {controls !== 'normal' ? (<span class={leftControlsClass.value as any} onClick={() => opreateValue("-")}><MIcon type={controls === 'operator' ? "icon-IconBasicMinus" : "icon-IconTreeOpen"}></MIcon></span>) : ''}
                {prefix ? (<span class="m-input-number-prefix">{prefix}</span>) : ''}
                <input type='number' min={min} max={max} value={currentValue.value} autofocus readonly={disabled} placeholder={placeholder} onFocusin={onFocuChange} onFocusout={onFocuChange} onBlur={onBlur} onFocus={onFocus} onInput={onInput}></input>
                {suffix ? (<span class="m-input-number-suffix">{suffix}</span>) : ''}
                {controls !== 'normal' ? (<span class={rightControlsClass.value as any} onClick={() => opreateValue('+')}><MIcon type={controls === 'operator' ? "icon-IconBasicPlus" : "icon-IconUp"}></MIcon></span>) : ''}
            </div>
        )
    }
})

export default InputNumber;