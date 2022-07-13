/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2022-01-19 17:21:29
 * @Description: 数字输入框 InputNumber
 */
import { h, computed, defineComponent, ref } from 'vue';
import props from './InputNumberProps';
import { MIcon } from '../../icon';
const InputNumber = defineComponent({
    name: 'InputNumber',
    props,
    emits: ["change", "blur", "focus", "update:modelValue"],
    setup(props, {slots, attrs, emit  }) {
        const actived = ref(props.autofocus);
        const currentValue: any = ref(props.modelValue || props.defaultValue);
        const classVars = computed(() => [
        props.controls!='operatorIcon'&&'m-input-number',
        props.controls=='operatorIcon'&&'m-input-number-i',
        props.controls, 
        actived.value && 'actived', 
        props.disabled && 'disabled', 
        props.errorText.trim() !== '' && 'error'])
        const styleVars = computed(() => {
            let textAlignVar = props.textAlign;
            if (!props.textAlign && props.controls === 'operator') textAlignVar = 'center';
            return {
                '--width': props.width,
                '--text-align': textAlignVar
            }
        });
        const leftControlsClass = computed(() => [
            props.controls!='operatorIcon'&&"m-input-number-icon m-input-number-icon-left", 
            props.controls=='operatorIcon'&&'m-input-number-i-icon m-input-number-i-icon-left',
            (props.disabled || typeof currentValue.value === 'number' && currentValue.value <= props.min) && 'disabled']);
        const rightControlsClass = computed(() => [
            props.controls!='operatorIcon'&&"m-input-number-icon m-input-number-icon-right", 
            props.controls=='operatorIcon'&&'m-input-number-i-icon m-input-number-i-icon-right',
            (props.disabled || typeof currentValue.value === 'number' && currentValue.value >= props.max) && 'disabled']);
        // 输入框焦点变化
        const onFocuChange = () => {
            actived.value = !actived.value;
        }
        // 失焦
        const onBlur = (event: Event) => {
            // 如果输入的非数字（--,++等）
            currentValue.value = currentValue.value ? Number(currentValue.value) : null;
            if (typeof currentValue.value !== 'number' && Number(currentValue.value) === 0) {
                (event.target as HTMLInputElement).value = '';
            }
            // 处理精度
            if (props.precision) {
                currentValue.value = currentValue.value.toFixed(props.precision);
                handelValue();
            }
            console.log(event);
            
            emit('blur', event);
        }
        // 获取焦点
        const onFocus = (event: Event) => {
            emit('focus', event);
        }
        // 输入事件
        const onInput = (event: Event) => {
            const value = (event.target as HTMLInputElement)?.value;
            currentValue.value = value;
            handelValue();
        }
        // 操作-- 鼠标按下
        let mouseTime: any;
        const onMousedown = (opreate: string) => {
            opreateValue(opreate);
            mouseTime = setTimeout(() => {
                mouseTime = setInterval(() => {
                    opreateValue(opreate);
                }, 200)
            }, 500)
        }
        // 操作-- 鼠标抬起
        const onMouseup = () => {
            clearInterval(mouseTime);   //清除setInterval的时间
        }
        // 操作数据
        const opreateValue = (opreate: string) => {
            if (props.disabled) return;
            if (typeof currentValue.value !== 'number') currentValue.value = Number(currentValue.value);
            if (!currentValue.value && currentValue.value !== 0) {
                currentValue.value = props.step;
            } else if (opreate === '+') {
                currentValue.value = currentValue.value + props.step;
            } else if (opreate === '-') {
                currentValue.value = currentValue.value - props.step;
            }
            // 解决计算精度问题
            currentValue.value = parseFloat(currentValue.value.toFixed(12));
            handelValue();
        }
        // 处理值
        const handelValue = () => {
            if (typeof currentValue.value === 'number') {
                currentValue.value > props.max ? currentValue.value = props.max : null;
                currentValue.value < props.min ? currentValue.value = props.min : null;
            }
            emit('update:modelValue', currentValue.value);
            emit('change', currentValue.value);
        }
        handelValue();

       
        
    
        return () => {
             // 带数字输入框的后插槽内容
            let suffixText;
            if (slots.suffix) {
                suffixText = <div class="suffix-text">{slots.suffix()}</div>
            }
            //前缀文字
            let prefix;
            if(props.prefix) {
                prefix = <span class="m-input-number-prefix">{props.prefix}</span>
            }
            //后缀文字
            let suffix;
            if(props.suffix) {
                suffix =  <span class="m-input-number-suffix">{props.suffix}</span>
            }
            //提示信息
            const message = props.errorText.trim() !== '' ? (<span class="m-input-tips">{props.errorText}</span>) : '';
            let last = null;
            if(props.controls=='operatorIcon') {
                last =  <div  class={classVars.value as any} style={styleVars.value as any}>
                    {<span class={leftControlsClass.value as any} onMousedown={() => onMousedown("-")} onMouseup={onMouseup} onMousemove={onMouseup}><MIcon type="IconBasicMinus"></MIcon></span>
                    }
                    {prefix}
                    <div class='m-input-number-i-box'>
                        < input type='number' min={props.min} max={props.max} value={currentValue.value} autofocus readonly={props.disabled} placeholder={props.placeholder} onFocusin={onFocuChange} onFocusout={onFocuChange} onBlur={onBlur} onFocus={onFocus} onInput={onInput} ></input >
                    </div>
                    {suffix}
                    {<span class={rightControlsClass.value as any} onMousedown={() => onMousedown("+")} onMouseup={onMouseup} onMousemove={onMouseup}><MIcon type= "IconBasicPlus"></MIcon></span>}
                    {message}
                </div >
            }else if(props.controls=='rightButton'){
                last =  <div  class={classVars.value as any} style={styleVars.value as any}>
                <div class='m-input-number-box'>
                    < input type='number' min={props.min} max={props.max} value={currentValue.value} autofocus readonly={props.disabled} placeholder={props.placeholder} onFocusin={onFocuChange} onFocusout={onFocuChange} onBlur={onBlur} onFocus={onFocus} onInput={onInput} ></input >
                </div>
                {suffixText}
                {message}
            </div >
            }else{
                last =  <div  class={classVars.value as any} style={styleVars.value as any}>
                    {props.controls !== 'normal' ? (<span class={leftControlsClass.value as any} onMousedown={() => onMousedown("-")} onMouseup={onMouseup} onMousemove={onMouseup}><MIcon type={props.controls === 'operator' ? "IconBasicMinus" : "IconTreeOpen"}></MIcon></span>) : ''
                    }
                    {prefix}
                    <div class='m-input-number-box'>
                        < input type='number' min={props.min} max={props.max} value={currentValue.value} autofocus readonly={props.disabled} placeholder={props.placeholder} onFocusin={onFocuChange} onFocusout={onFocuChange} onBlur={onBlur} onFocus={onFocus} onInput={onInput} ></input >
                    </div>
                    {suffix}
                    {props.controls !== 'normal' ? (<span class={rightControlsClass.value as any} onMousedown={() => onMousedown("+")} onMouseup={onMouseup} onMousemove={onMouseup}><MIcon type={props.controls === 'operator' ? "IconBasicPlus" : "IconUp"}></MIcon></span>) : ''}
                    {message}
                </div >
            }

            return (
                last 
            )
        }
    }
})

export default InputNumber;