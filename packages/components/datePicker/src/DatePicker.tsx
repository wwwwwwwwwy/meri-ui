// @ts-nocheck
/*
 * @Description: 日期选择器
 */
import {defineComponent, h, PropType, computed, ref, watch, Teleport, Transition, inject,nextTick} from 'vue';
import {DatePickerProps, typeList, timeFormat} from "./DatePickerProps";
import {IconMeriActionCalendar, IconMeriComponentCancel} from "meri-icon";
import DateTypePanel from "./component/DateTypePanel";
import YearTypePanel from "./component/YearTypePanel";
import MonthTypePanel from "./component/MonthTypePanel";
import DaterangePanel from "./component/DaterangePanel";
import DatetimePanel from "./component/DatetimePanel";
import {onClickOutside, templateRef} from "@vueuse/core";
import {usePopupStyle} from '../../select/src/usePopupStyle';
import MButton from '../../button'
import {FormItemContextKey} from '../../utils/injectionKey';
import dayjs from "dayjs";

const DatePicker = defineComponent({
    name: "DatePicker",
    props: DatePickerProps,
    emits: ['change', 'update:modelValue', 'visibleChange', 'focus', 'blur', 'clear'],
    components: {
        IconMeriActionCalendar,
        IconMeriComponentCancel,
        DateTypePanel,
        YearTypePanel,
        MonthTypePanel,
        DaterangePanel,
        DatetimePanel,
        MButton
    },
    setup(props, {slots, attrs, emit}) {
        const FormItemContext = inject(FormItemContextKey)
        let dateKey = ref(0);
        // 输入框中的选中值
        let inputValue = ref(props.modelValue);

        /*下拉框 - start*/
        // 当前组件
        const target = templateRef<HTMLElement>('target', null);
        const refTrigger = templateRef<HTMLElement>('trigger', null)
        // 当前显示的弹窗
        const refPopup = templateRef<HTMLElement>('popup', null)

        // 私有的展开收齐状态
        const selfOpen = ref(false)

        watch(selfOpen, () => {
            if (selfOpen.value) {
                refTrigger.value.focus()
                emit('focus')
            } else {
                refTrigger.value.blur()
                emit('blur')
            }
        })

        watch(() => props.modelValue, (newValue: any) => {
            inputValue.value = newValue;
        })

        // 事件 - 选择框获取焦点
        const focus = () => {
            selfOpen.value = true
        }
        // 事件 - 选择框失去焦点
        const blur = () => {
            selfOpen.value = false
        }
        // 事件 - 显示下拉面板
        const handleClickTrigger = (event: Event) => {
            if (props.disabled) {
                event.preventDefault()
                return
            }
            refTrigger.value.focus()
            selfOpen.value = !selfOpen.value
            dateKey.value += 1;
            // 触发下拉框出现/隐藏事件
            emit('visibleChange', selfOpen.value, event);
        }

        // 点击空白处隐藏下拉面板
        onClickOutside(
            target,
            event => {
                if (event.target.className === 'm-select-menu-item-name') return;
                blur()
            },
            {ignore: [refPopup], capture: false}
        )

        const {windowStyle} = usePopupStyle(target, {topOffset: 8, align: props.placement, level: 'Left',isShow: selfOpen});
        /*下拉框 - end*/

        /*计算属性 - start*/
        // 日期类型
        const dateType = computed(() => {
            const dateType = {
                [typeList.DATE]: DateTypePanel,
                [typeList.YEAR]: YearTypePanel,
                [typeList.MONTH]: MonthTypePanel,
                [typeList.DATERANGE]: DaterangePanel,
                [typeList.MONTHRANGE]: DaterangePanel,
                [typeList.YEARRANGE]: DaterangePanel,
                [typeList.DATETIME]: DatetimePanel,
                [typeList.DATETIMERANGE]: DaterangePanel,
            }
            return dateType[props.type];
        })
        // 是否显示clear图标
        const isShowClearIcon = computed(() => {
            return !props.disabled && props.clearable && inputValue.value;
        })
        /*计算属性 - end*/

        /*事件 - 选中*/
        const handleChange = (value: string, event: Event) => {
            inputValue.value = value;
            // 关闭下拉框，使用定时器原因：还未看到选中结果，弹框就已关闭
            setTimeout(() => {
                selfOpen.value = false;
            }, 50)
            emit('update:modelValue', value);
            emit('change', value, event);
            nextTick(()=>{
                FormItemContext && FormItemContext?.validate('change').catch(() => { })
            })
        }
        // 事件 - 清空
        const handleClear = (event: Event) => {
            event.stopPropagation();
            inputValue.value = '';
            // 关闭下拉框，使用定时器原因：还未看到选中结果，弹框就已关闭
            setTimeout(() => {
                selfOpen.value = false;
            }, 50)
            emit('clear', event);
            emit('update:modelValue', '');
            emit('change', '', event);
            nextTick(()=>{
                FormItemContext && FormItemContext?.validate('change').catch(() => { })
            })
        }
        // 帮助 - 获取可选择的日期范围
        const helpGetScopeTime = (value: string) => {
            let timeList = value.split('-')
            let start = timeList.length ? timeList[0] : '';
            let end = timeList.length > 1 ? timeList[1] : '';
            if (!(start && end)) {
                return {scopeStart: '', scopeEnd: ''}
            }

            let scopeFormat = ''
            switch (props.type) {
                case typeList.YEAR:
                case typeList.YEARRANGE:
                    scopeFormat = 'YYYY'
                    break;
                case typeList.MONTH:
                case typeList.MONTHRANGE:
                    scopeFormat = 'YYYY.MM'
                    break;
                case typeList.DATE:
                case typeList.DATERANGE:
                    scopeFormat = 'YYYY.MM.DD'
                    break;
                case typeList.DATETIME:
                case typeList.DATETIMERANGE:
                    scopeFormat = `YYYY.MM.DD ${timeFormat[props.timePicker.format]}`
                    break;
            }

            return {
                scopeStart: dayjs(start).isValid() ? dayjs(start).format(scopeFormat) : '',
                scopeEnd: dayjs(end).isValid() ? dayjs(end).format(scopeFormat) : ''
            }
        }


        const renderUI = () => {
            // UI - 选中结果
            const resultUI = (<div
                ref="trigger"
                class={['m-date-picker__result', props.disabled && 'disabled', props.errorInfo && 'error']}
                style={{width: `${props.width}px`}}
                onClick={handleClickTrigger}
            >
                <IconMeriActionCalendar
                    color='#1B2129'
                    class='date-icon'
                />
                {props.caption && <span>{props.caption}</span>}
                <span class={['m-date-picker__result_text', inputValue.value ? '' : 'empty']}>{inputValue.value ? inputValue.value : props.placeholder}</span>
                {isShowClearIcon.value && <IconMeriComponentCancel
                    hoverColor={`var(--blue-500)`}
                    class='clear-icon'
                    onClick={handleClear}
                />}
                {props.errorInfo && <div class='m-date-picker__result_error'>{props.errorInfo}</div>}
            </div>)

            let {scopeStart = '', scopeEnd = ''} = helpGetScopeTime(props.scope);
            // 滚动条区域
            const popup = (
                <div
                    ref="popup"
                    class="m-select-menu date-picker-popup"
                    placement={windowStyle.placement}
                    key={`${props.type}_${dateKey.value}`}
                >
                    {slots.panelHeader?.()}
                    {slots.default ? (
                        <section
                            ref="content"
                            class="m-select-menu-content"
                        >
                            {slots.default?.()}
                        </section>
                    ) : (
                        h(dateType.value, {
                            type: props.type,
                            modelValue: props.modelValue || '',
                            timePicker:props.timePicker,
                            scopeStart,
                            scopeEnd,
                            onChange: handleChange,
                            onCancle: blur,
                        })
                    )}
                </div>
            )

            // window
            const window = (
                <Teleport to="body">
                    <Transition name="m-select-zoom">
                        {selfOpen.value ? (
                            <div
                                class="m-select-window"
                                style={{...windowStyle}}
                                v-show={selfOpen.value}
                                placement={windowStyle.placement}
                            >
                                {popup}
                            </div>
                        ) : null}
                    </Transition>
                </Teleport>
            )

            return (
                <div
                    ref="target"
                    class={[
                        'm-date-picker',
                    ]}
                >
                    {resultUI}
                    {window}
                </div>
            )
        }
        return {
            renderUI,
            dateType
        }
    },
    render() {
        return this.renderUI();
    }
})
export default DatePicker;
