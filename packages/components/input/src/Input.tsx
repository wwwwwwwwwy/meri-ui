// @ts-nocheck
import { templateRef, useEventListener } from '@vueuse/core';
import { defineComponent, h, inject, nextTick, ref ,watch,onMounted,computed} from 'vue';
import inputProps from "./InputProps"
import { IconMeriComponentCancel, IconMeriActionLock } from 'meri-icon'
import * as components from "meri-icon";
import Tips from '../../popover/src/Popover'

import "meri-icon/lib/style.css"
import { FormItemContextKey } from '../../utils/injectionKey';
const Input = defineComponent({
    name: "Input",
    props: inputProps,
    emits: ["input", "focus", "blur", "change", "keyup", "pressEnter", "update:modelValue", "clear"],

    setup(props, { slots, attrs, emit }) {
        const FormItemContext = inject(FormItemContextKey, undefined);
        const input = templateRef<HTMLElement>('input');
        const textarea = templateRef<HTMLElement>('textarea');
        const showPsd = templateRef<HTMLElement>('showPsd');
        const classNames = ref(new Set([]));
        const classNamesInner = ref(new Set([]));
        let show = ref(props.showPassword);
        const autofocus = ref(props.autofocus)
        if (props.type != 'textarea') {
            classNames.value.add('m-input');
            classNames.value.delete('m-input-textarea');
        } else {
            classNames.value.delete('m-input');
            classNames.value.add('m-input-textarea')
        }
        nextTick(()=>{
            if(props.autofocus && !props.disabled)input.value.focus()
        })
        if (props.disabled) classNames.value.add("disabled");
        // 有错误信息是添加错误信息
        if (props.errorText) classNamesInner.value.add("error");
        watch(
			() => [props.disabled],
			() => {
                props.disabled?classNames.value.add("disabled"):classNames.value.delete("disabled");
			}
		)

        const useIsShowTips = (target: Ref<HTMLElement>, isAuto = true): Ref<boolean> => {
			const isShowTips = ref(false)
			useEventListener(target, 'mouseenter', evt => {
				if (props.modelValue) {
					isShowTips.value = isAuto ? target.value?.scrollWidth - 2 >= target.value?.clientWidth : true
				}
			})
			useEventListener(target, 'mouseleave', evt => {
				isShowTips.value = false
			})
			return isShowTips
		}
        
        // 绑定对应得事件回调
        useEventListener(input || textarea, 'input', (e: Event) => {
            if (e.target) emit("update:modelValue", (e.target as unknown as any).value);
            if(props.autosize){
                adjustTextareaHeight()
            }
            emit("input", (e.target as unknown as any).value)
            nextTick(()=>{
                FormItemContext && FormItemContext?.validate('change').catch(() => { })
            })
        })
        const adjustTextareaHeight = () =>{
            // console.log('input.value.scrollHeight',input.value.style.height,input.value.scrollHeight);
            input.value.style.height = 'auto';
            input.value.style.height = input.value.scrollHeight? input.value.scrollHeight - 32 + 'px':'32px';
        }
        // 获取焦点事件
        useEventListener(input || textarea, 'focus', (e) => {
            classNamesInner.value.add("focus");
            emit("focus", e)
        })
        // 失去焦点事件
        useEventListener(input || textarea, 'blur', (e) => {
            if ((e.target as unknown as any).value.length == 0) {
                show.value = false;
            }
            classNamesInner.value.delete("focus");
            emit("blur", e)
            nextTick(()=>{
                FormItemContext && FormItemContext?.validate('blur').catch(() => { })
            })
        })
        // keyup
        useEventListener(input || textarea, 'keyup', (e) => {
            emit("keyup", e)
        })
        // pressEnter
        useEventListener(input || textarea, 'keydown', (e) => {
            if (e.keyCode === 13) {
                emit("pressEnter", e)
            }
        })
        // active
        useEventListener(input || textarea, 'active', (e) => {
            classNamesInner.value.delete("active");
        })
        useEventListener(input || textarea, 'change', (e) => {
            emit("change", (e.target as unknown as any).value)
        })
        // 密码输入框
        useEventListener(showPsd, 'click', (e) => {
            show.value = !show.value;
        })
        let clear = () => {
            emit("update:modelValue", "");
            emit('clear', '');
            nextTick(()=>{
                FormItemContext && FormItemContext?.validate('change').catch(() => { })
            })
            input.value.focus()
        }
        let mousemove = () => {
            if(props.disabled){
                return
            }else{ 
                classNamesInner.value.add('hover')
            }
        }
        let mouseleve = () => {
            classNamesInner.value.delete('hover')
        }
        const single = templateRef<HTMLElement>('input', null)
		const isSingleTips = useIsShowTips(single)
        return () => {

            // 前图标
            let prefixIcon;
            // 后图标
            let suffixIcon = null;
            // 前文字
            let prefixText;
            // 后文字
            let suffixText;
            //验证码
            let vericodeText = null;
            // 输入框的class
            let inputClassNames = ["input"];
            let showWordLimit = null;
            let message = null;
            // 前内容
            if (props.type !== "textarea") {
                // 前图标
                if ((props.prefixIcon || slots.prefix)) {
                    inputClassNames.push('input-inherit')
                    let type = props.prefixIcon;
                    const CurrenIcon = components[type];
                    prefixIcon = <div class={["prefix-icon", slots.prefix ? '' : 'prefix-icon-right']}>{slots.prefix ? <div class='icon'>{slots.prefix()} </div> : null}  {props.prefixIcon ? <div class='icon'><CurrenIcon size={16}></CurrenIcon></div> : null} </div>
                }

                //清空图标 +  后图标
                const hasClear = props.clearable && props.modelValue?.length && (classNamesInner.value.has('hover') || classNamesInner.value.has('focus'));
                if (props.suffixIcon || slots.suffix || hasClear) {
                    inputClassNames.push('input-inherit')
                    let type = props.suffixIcon;
                    const CurrenIcon = components[type];
                    suffixIcon =
                        <div class={["suffix-icon", slots.suffix ? '' : 'suffix-icon-right']}>
                        {hasClear ? <div class='icon clear' onClick={clear}><IconMeriComponentCancel size={16} hoverColor={`var(--blue-500)`}></IconMeriComponentCancel></div> : null}
                        {slots.suffix ? <div class='icon'>{slots.suffix()}</div> : null}
                        {props.suffixIcon ? <div class='icon'><CurrenIcon size={16}></CurrenIcon></div> : null}
                        </div>
                }

                // 前内容
                if (slots.prepend) {
                    inputClassNames.push('input-inherit')
                    const style:CSSProperties = {};
                    if(props.prependSuffixWidth){
                        style.width = props.prependSuffixWidth + 'px';
                    }else{
                        style.minWidth = '48px';
                    }
                    prefixText = <div class="prefix-text" style={style}>{slots.prepend()}</div>
                    classNamesInner.value.add("prefix-border");
                }

                if (slots.dropdown) {
                    inputClassNames.push('input-inherit')
                    prefixText = <div class="dropdown">{slots.dropdown()}</div>
                }

                // 后内容
                if (slots.append) {
                    inputClassNames.push('input-inherit')
                    const style:CSSProperties = {};
                    if(props.appendSuffixHeight){
                        style.width = props.appendSuffixHeight + 'px';
                    }else{
                        style.minWidth = '48px';
                    }
                    suffixText = <div class="suffix-text" style={style}>{slots.append()}</div>
                    classNamesInner.value.add("suffix-border");
                }
                // 验证码插槽
                if (slots.vericode) {
                    inputClassNames.push('input-inherit')
                    vericodeText = <div class='verification-code'>
                        <span>|</span>
                        <div class='verification-text' disabled={props.disabled}>{slots.vericode()}</div>
                    </div>
                }
            }
            if (props.maxlength) {
                // 报错信息
                message = props.errorText ? <span class="message">{props.errorText}</span> : null;
                let totalClass = props.type == 'textarea' ? ['total'] : ['error-total'];
                if (typeof props.maxlength == "object") {
                    if (props.modelValue.length / props.maxlength.length > 1) {
                        totalClass.push("over-color");
                        // 报错信息
                        message = props.maxlength.errorText ? <span class="message">{props.maxlength.errorText}</span> : null;
                        classNamesInner.value.add("error");
                    } else {
                        // 报错信息
                        // message = props.errorText ? <span class="message">{props.errorText}</span> : null;

                        if (props.errorText) {
                            classNamesInner.value.add("error");
                        } else {
                            classNamesInner.value.delete("error");
                        }
                    }
                    showWordLimit = props.showWordLimit ? <div class={totalClass}>{props.modelValue.length}/{props.maxlength.length}</div> : null
                }
                if (typeof props.maxlength == "number") {
                    showWordLimit = props.showWordLimit ? <div class={totalClass}>{props.modelValue.length}/{props.maxlength}</div> : null;
                    if(!!props.modelValue){
                        if (props.modelValue.length / props.maxlength > 1) {
                            showWordLimit = props.showWordLimit ? <div class={totalClass}>{props.maxlength}/{props.maxlength}</div> : null;
                        }
                    }
                    if (props.errorText) {
                        classNamesInner.value.add("error");
                    } else {
                        classNamesInner.value.delete("error");
                    }
                }
            } else {
                // 报错信息
                message = props.errorText ? <span class="message">{props.errorText}</span> : null;

                if (props.errorText) {
                    classNamesInner.value.add("error");
                } else {
                    classNamesInner.value.delete("error");
                }
            }

            const DomProps = {
                ...attrs,
                class: classNames.value,
            };

            // 输入框所有的属性
            const inputAttrs = {
                ...attrs,
                class: inputClassNames,
                style: {}
            }

            // 组件宽度计算函数
            const isPercentage = (value:string | number) => {
                if (typeof value === 'string') {
                  if (value.endsWith('%')) {
                    return value;
                  } else if (value.endsWith('px')) {
                    return value;
                  }
                  return value + 'px';
                }else if(typeof value === 'number'){
                    return value + 'px';
                }
            }
            const content = () => {
                let cont = <div style="max-width: 420px; overflow: auto">
					<MScrollbar maxHeight={480}>
						<div style="word-break:break-all;">
							{slots.default?.() || <span>{props.modelValue}</span>}
						</div>
					</MScrollbar>
				</div>
				return cont
			}
            // 计算
            const computedMinHeight = computed(() => {
                return props.autosize.minRows ? `${props.autosize.minRows * 32}px` : 'auto';
            })
            const computedMaxHeight = computed(() => {
                return props.autosize.maxRows ? `${props.autosize.maxRows * 32}px` : 'none';
            })
            // 输入框
            let input = null;
            let total = null;
            let showPsdIcon = null;
            const type = show.value ? 'IconMeriComponentHide' : 'IconMeriComponentShow';
            const CurrenIcon = components[type];
            if (props.type === "password") {
                showPsdIcon = props.modelValue?.length && props.showPassword ? <div class="suffix-icon" ref="showPsd" > <CurrenIcon size={18} hoverColor={`var(--blue-500)`}></CurrenIcon> </div> : null;
                input = <input disabled={props.disabled} ref="input"  style={{ lineHeight: Number(props.height)  + 'px' , height:Number(props.height) - 4  + 'px' }} value={props.modelValue}    {...inputAttrs} type={show.value || !props.showPassword ? 'password' : 'text'} placeholder={props.placeholder} />;
            } else if (props.type === "vericode") {
                input = <input disabled={props.disabled} ref="input"  style={{ lineHeight: Number(props.height)  + 'px' , height:Number(props.height) - 4  + 'px' }} value={props.modelValue}   {...inputAttrs} placeholder={props.placeholder} />;
            } else if (props.type === "textarea") {
                if(props.autosize){
                    // console.log('autosize',props.autosize,props.rows);
                    input = <textarea disabled={props.disabled}
                    style={{ minHeight: computedMinHeight.value , maxHeight: computedMaxHeight.value , minWidth:`calc(${isPercentage(props.width)} - 26px)`}} 
                    value={props.modelValue} 
                    placeholder={props.placeholder}  
                    {...inputAttrs} 
                    ref="input" 
                    maxlength={typeof props.maxlength == "object" ? '' : props.maxlength} />;
                }else{
                    input = <textarea disabled={props.disabled}  auto-height="true" style={{ minHeight: Number(props.height) - 34 + 'px', minWidth:`calc(${isPercentage(props.width)} - 26px)`}} value={props.modelValue} placeholder={props.placeholder} rows={props.rows} {...inputAttrs} ref="input" maxlength={typeof props.maxlength == "object" ? '' : props.maxlength} />;
                }
            } else {
                input =
                    <Tips
                    v-slots={{ content }}
                    trigger="manually"
                    style="padding:8px;"
                    isOpen={isSingleTips.value as Boolean}
                    placement="top"
                    theme="dark"
                    showArrow={false}>
                        <input ref="input" disabled={props.disabled} style={{ lineHeight: Number(props.height)  + 'px' , height:Number(props.height) - 4  + 'px'}} value={props.modelValue} type={props.type}  {...inputAttrs} placeholder={props.placeholder} maxlength={typeof props.maxlength == "object" ? '' : props.maxlength} />;
                    </Tips>
            }
            return (
                <div disabled={props.disabled} class={Array.from(classNames.value)} style={{ height: props.type !== "textarea" ? (props.type === "password" || props.type === "vericode" ? (props.height || 40) + 'px' : props.height + 'px') : '', width: props.type !== "textarea" ? isPercentage(props.width) : '' }} >
                    {prefixText}
                        <div class={["inner-input", Array.from(classNamesInner.value)]} onMousemove={mousemove} onMouseleave={mouseleve} style={{ background:props.disabled?'var(--gray-200)':''}}>
                            {prefixIcon}
                            {input}
                            {total}
                            {suffixIcon}
                            {showPsdIcon}
                            {message}
                            {vericodeText}
                            {showWordLimit}
                        </div>
                    {suffixText}
                </div>
            )
        }
    }
})
export default Input;
