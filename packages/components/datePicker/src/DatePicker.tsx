// @ts-nocheck
/*
 * @Description: 日期选择器
 */
import {defineComponent, h, PropType, computed, ref, watch, Teleport, Transition, inject, nextTick} from 'vue'
import {DatePickerProps, typeList, timeFormat, IRangeSelectTime} from './DatePickerProps'
import {IconMeriActionCalendar, IconMeriComponentCancel} from 'meri-icon'
import DateTypePanel from './component/DateTypePanel'
import YearTypePanel from './component/YearTypePanel'
import MonthTypePanel from './component/MonthTypePanel'
import DaterangePanel from './component/DaterangePanel'
import DatetimePanel from './component/DatetimePanel'
import {onClickOutside, templateRef} from '@vueuse/core'
import {usePopupStyle} from '../../select/src/usePopupStyle'
import MButton from '../../button'
import {FormItemContextKey} from '../../utils/injectionKey'
import {useZIndex} from '../../utils/z-index'
import dayjs from './component/compatibleDayjs'
import Popover from '../../popover/src/Popover'
import {helpGetTimeFormat} from "./component/dateTool";

const DatePicker = defineComponent({
    name: 'DatePicker',
    inheritAttrs: false,
    props: DatePickerProps,
    emits: ['change', 'update:modelValue', 'visibleChange', 'focus', 'blur', 'clear', 'rangSelected'],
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
        const FormItemContext = inject(FormItemContextKey, undefined)
        let dateKey = ref(0)
        // 输入框中的选中值
        let inputValue = ref(props.modelValue)

        /*下拉框 - start*/
        // 当前组件
        const target = templateRef<HTMLElement>('target', null)
        const refTrigger = templateRef<HTMLElement>('trigger', null)
        // 当前显示的弹窗
        const refPopup = templateRef<HTMLElement>('popup', null)

        // 私有的展开收齐状态
        const selfOpen = ref(false)

        // range类型placeholder，兼容回显当前选中结果
        let placeholderRange = ref(props.placeholder)
        // datetime类型placeholder，兼容回显当前选中结果
        let placeholderDatetime = ref(props.placeholder)

        watch(selfOpen, () => {
            if (selfOpen.value) {
                refTrigger.value.focus()
                //1. 看板打开，placeholder显示当前选中结果
                placeholderRange.value = inputValue.value ? inputValueFormatRange.value : props.placeholder
                placeholderDatetime.value = inputValue.value ? inputValue.value : props.placeholder
                emit('focus')
            } else {
                refTrigger.value.blur()
                //2.看板关闭，重置range类型placeholder
                placeholderRange.value = props.placeholder
                placeholderDatetime.value = props.placeholder
                emit('blur')
            }
        })

        watch(
            () => props.modelValue,
            (newValue: any) => {
                inputValue.value = newValue
            }
        )

        // 事件 - 选择框获取焦点
        const focus = () => {
            selfOpen.value = true
        }
        // 事件 - 选择框失去焦点
        const blur = () => {
            !props.forbidPanelHide && (selfOpen.value = false)
        }
        // 事件 - 显示下拉面板
        const handleClickTrigger = (event: Event) => {
            if (props.disabled) {
                event.preventDefault()
                return
            }
            refTrigger.value.focus()
            selfOpen.value = !selfOpen.value
            dateKey.value += 1
            // 触发下拉框出现/隐藏事件
            emit('visibleChange', selfOpen.value, event)
        }

        // 点击空白处隐藏下拉面板
        onClickOutside(
            target,
            event => {
                try {
                    if (event.target.className && (
                        event.target.className.includes('m-select-menu-item') ||
                        event.target.className.includes('m-select-menu-item-name') ||
                        event.target.className.includes('date-picker-select-node')
                    )) return
                } catch {
                }
                blur()
            },
            {ignore: [refPopup]}
        )

        const {windowStyle} = usePopupStyle(target, {
            topOffset: 8,
            align: props.placement,
            level: 'Left',
            isShow: selfOpen
        })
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
                [typeList.DATETIMERANGE]: DaterangePanel
            }
            return dateType[props.type]
        })
        // 是否显示clear图标
        const isShowClearIcon = computed(() => {
            return !props.disabled && props.clearable && inputValue.value
        })

        // range类型选中结果格式化
        const inputValueFormatRange = computed(() => {
            if (!props.format) return inputValue.value

            let {completion} = helpGetTimeFormat(props.timePicker.format);

            const start = `${inputValue.value.split('-')[0]}${completion}`
            const end = `${inputValue.value.split('-')[1]}${completion}`
            const startTime = start && props.yearSelectHide && !start.includes('2024.') ? `2024.${start}` : start
            const endTime = end && props.yearSelectHide && !end.includes('2024.') ? `2024.${end}` : end
            return `${dayjs(startTime).format(props.format)}${props.rangeSeparator}${dayjs(endTime).format(props.format)}`
        })
        // 最终的placeholder
        const placeholderResult = computed(() => {
            let {completion} = helpGetTimeFormat(props.timePicker.format);
            let result = inputValue.value ? (props.format ? dayjs(`${inputValue.value}${completion}`).format(props.format) : inputValue.value) : props.placeholder;
            switch (props.type) {
                case typeList.DATERANGE:
                case typeList.MONTHRANGE:
                case typeList.YEARRANGE:
                case typeList.DATETIMERANGE:
                    result = placeholderRange.value;
                    break
                case typeList.DATETIME:
                    result = placeholderDatetime.value;
                    break
            }
            return result;
        })

        // 最终的显示结果
        const formatDate = computed(() => {
            let inputResult = inputValue.value

            const {completion} = helpGetTimeFormat(props.timePicker.format);
            // 兼容自定义回显格式
            if (props.format && inputValue.value) {
                props.type.includes('range') ?
                    inputResult = inputValueFormatRange.value :
                    inputResult = dayjs(`${inputValue.value}${completion}`).format(props.format)
            }
            return inputResult && !selfOpen.value ? inputResult : placeholderResult.value
        })
        /*计算属性 - end*/

        /*事件 - 选中*/
        const handleChange = (value: string, event: Event) => {
            inputValue.value = value
            let rValue = value;
            // 兼容隐藏年份选择时的返回格式
            if (props.yearSelectHide && props.type === typeList.DATERANGE) {
                const rangeList = value.split('-')
                const rStart = rangeList?.length ? dayjs(rangeList[0]).format('MM.DD') : ''
                const rEnd = rangeList?.length > 1 ? dayjs(rangeList[1]).format('MM.DD') : ''
                rStart && rEnd && (rValue = `${rStart}-${rEnd}`)
            }
            const yearSelectHideValue = value && value.split(props.rangeSeparator)?.length
            // 关闭下拉框，使用定时器原因：还未看到选中结果，弹框就已关闭
            setTimeout(() => {
                !props.forbidPanelHide && (selfOpen.value = false)
            }, 50)
            emit('update:modelValue', rValue)
            emit('change', rValue, event)
            nextTick(() => {
                FormItemContext && FormItemContext?.validate('change').catch(() => {
                })
            })
        }
        // 事件 - 清空
        const handleClear = (event: Event) => {
            event.stopPropagation()
            inputValue.value = ''
            // 关闭下拉框，使用定时器原因：还未看到选中结果，弹框就已关闭
            setTimeout(() => {
                !props.forbidPanelHide && (selfOpen.value = false)
            }, 50)
            emit('clear', event)
            emit('update:modelValue', '')
            emit('change', '', event)
            nextTick(() => {
                FormItemContext && FormItemContext?.validate('change').catch(() => {
                })
            })
        }
        // 1. 范围、看板显示，已有选中值：开始时间+结束时间；手动选中：更改

        // 事件 - 范围看板选择回调
        const handleRangeSelected = ({startTime, endTime}: IRangeSelectTime) => {
            if (startTime || endTime) {
                let {completion} = helpGetTimeFormat(props.timePicker.format);
                let start = props.format && startTime ? dayjs(`${startTime}${completion}`).format(props.format) : startTime
                let end = props.format && endTime ? dayjs(`${endTime}${completion}`).format(props.format) : endTime
                placeholderRange.value = `${start}${props.rangeSeparator}${end}`
            } else {
                // singlePanel = true:切换年份时清空placeholder
                placeholderRange.value = props.placeholder
            }
            emit('rangSelected', {startTime, endTime})
        }

        // 事件 - 日期+时间点选择回调
        const handleDatetimeSelected = (value) => {
            let {completion} = helpGetTimeFormat(props.timePicker.format);

            placeholderDatetime.value = value && props.format ? dayjs(`${value}${completion}`).format(props.format) : value
        }

        // 帮助 - 获取可选择的日期范围
        const helpGetScopeTime = (value: string) => {
            let timeList = value.split('-')
            let start = timeList.length ? timeList[0] : ''
            let end = timeList.length > 1 ? timeList[1] : ''
            if (!(start && end)) {
                return {scopeStart: '', scopeEnd: ''}
            }

            props.yearSelectHide && (start = `2024.${start}`)
            props.yearSelectHide && (end = `2024.${end}`)

            let scopeFormat = ''
            switch (props.type) {
                case typeList.YEAR:
                case typeList.YEARRANGE:
                    scopeFormat = 'YYYY'
                    break
                case typeList.MONTH:
                case typeList.MONTHRANGE:
                    scopeFormat = 'YYYY.MM'
                    break
                case typeList.DATE:
                case typeList.DATERANGE:
                    scopeFormat = 'YYYY.MM.DD'
                    break
                case typeList.DATETIME:
                case typeList.DATETIMERANGE:
                    scopeFormat = `YYYY.MM.DD ${timeFormat[props.timePicker.format]}`
                    break
            }

            return {
                scopeStart: dayjs(start).isValid() ? dayjs(start).format(scopeFormat) : '',
                scopeEnd: dayjs(end).isValid() ? dayjs(end).format(scopeFormat) : ''
            }
        }

        // 事件 - 手动设置看板选中时间
        const handleSetRangeSelected = ({startTime, endTime}) => {
            // console.log(rangeRef.value)
            rangeRef.value.handleSetRangeSelected({startTime, endTime})
        }

        const rangeRef = ref(null)

        const renderUI = () => {
            // UI - 选中结果
            const resultUI = (
                <div
                    ref="trigger"
                    class={[
                        'm-date-picker__result',
                        props.disabled && 'disabled',
                        props.errorInfo && 'error',
                        props.simpleStyle && 'simple',
                        props.clearable && 'clear',
                        props.width === 'auto' && 'width-auto',
                        selfOpen.value && 'focus'
                    ]}
                    style={{width: !props.simpleStyle ? `${props.width}px` : 'auto'}}
                    onClick={handleClickTrigger}
                >
                    <IconMeriActionCalendar
                        color={props.disabled ? 'var(--gray-400)' : 'var(--gray-900)'}
                        class="date-icon"
                    />
                    {props.caption && <span class="m-date-picker__result_caption">{props.caption}</span>}
                    <span
                        class={[
                            'm-date-picker__result_text',
                            !inputValue.value.length || selfOpen.value ? 'empty' : ''
                        ]}
                        style={!inputValue.value.length ? props.placeholderStyle : {}}
                    >
						{formatDate.value}
					</span>
                    {isShowClearIcon.value && (
                        <IconMeriComponentCancel
                            hoverColor={`var(--blue-500)`}
                            class="clear-icon"
                            onClick={handleClear}
                        />
                    )}
                    {props.errorInfo && <div class="m-date-picker__result_error">{props.errorInfo}</div>}
                </div>
            )

            let {scopeStart = '', scopeEnd = ''} = helpGetScopeTime(props.scope)
            // 滚动条区域
            const popup = () => (
                <div
                    ref="popup"
                    class="date-picker-popup"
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
                            scopeStart,
                            scopeEnd,
                            ...props,
                            onChange: handleChange,
                            onCancle: blur,
                            onRangeSelected: handleRangeSelected,
                            onDatetimeSelected: handleDatetimeSelected,
                            ref: rangeRef,
                        }, slots)
                    )}
                </div>
            )

            const defaultDom = () => (
                <div
                    ref="target"
                    class={['m-date-picker']}
                    {...attrs}
                >
                    {props.disabled && props.disabledTipsText ? (<m-popover
                        content={props.disabledTipsText}
                        show-arrow={false}
                        theme="darkTransparent"
                    >
                        {resultUI}
                    </m-popover>) : resultUI}
                </div>
            )
            return (
                <Popover
                    {...props.popoverAttrs}
                    transition="m-datepicker-zoom"
                    trigger="manually"
                    isOpen={selfOpen.value}
                    showArrow={false}
                    placement="bottom-start"
                    class="m-select-window"
                >
                    {{
                        default: () => defaultDom(),
                        content: () => popup()
                    }}
                </Popover>
            )
        }
        return {
            renderUI,
            dateType,
            blur,
            handleSetRangeSelected
        }
    },
    render() {
        return this.renderUI()
    }
})
export default DatePicker
