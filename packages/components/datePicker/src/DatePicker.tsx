// @ts-nocheck
/*
 * @Description: 日期选择器
 */
import {defineComponent, h, PropType, computed, ref, watch, Teleport, Transition, inject, nextTick} from 'vue'
import {DatePickerProps, typeList, timeFormat, IRangeSelectTime, typeSwitchData} from './DatePickerProps'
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
import MTabs from "../../tabs";

const DatePicker = defineComponent({
    name: 'DatePicker',
    inheritAttrs: false,
    props: DatePickerProps,
    emits: ['change', 'update:modelValue', 'visibleChange', 'focus', 'blur', 'clear', 'rangSelected', 'update:typeSwitchSelected', 'typeSwitchChange'],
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
        // 看板内切换类型时，选中的类型id
        let typeSwitchSelected = ref('')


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
        // isShowTypeSwitch=true时，显示的tab列表
        const typeTabList = computed(() => {
            return props.showTypeSwitch ? typeSwitchData.filter(item => props.typeSwitchList.includes(item.id)) : []
        })

        // 是否显示看板中日期类型切换
        const isShowTabSwitch = computed(() => {
            return typeTabList.value.length && props.showTypeSwitch
        })

        // 最终看板显示的类型（兼容是否有看板内类型切换的情况）
        const typeResult = computed(() => {
            if (isShowTabSwitch.value) {
                return `${typeSwitchSelected.value}${props.typeSwitchRange ? (isRangeItem.value ? 'range' : '') : ''}`
            } else if (props.toggleRange && isRangeItem.value) {
                return `${props.type}range`
            } else {
                return props.type
            }
        })

        const isRangeItem = ref(props.type.includes('range'));

        const handleRangeChange = (value: boolean) => {
            isRangeItem.value = value;
        }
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
                [typeList.WEEK]: DateTypePanel,
                [typeList.WEEKRANGE]: DaterangePanel
            }
            return dateType[typeResult.value]
        })


        // 是否显示clear图标
        const isShowClearIcon = computed(() => {
            return !props.disabled && props.clearable && inputValue.value
        })

        // range类型选中结果格式化
        const inputValueFormatRange = computed(() => {

            if (!props.format && inputValueType.value !== typeList.WEEKRANGE) return inputValue.value

            let {completion} = helpGetTimeFormat(props.timePicker.format);

            const start = `${inputValue.value.split('-')[0]}${completion}`
            const end = `${inputValue.value.split('-')[1]}${completion}`
            const startTime = start && props.yearSelectHide && !start.includes('2024.') ? `2024.${start}` : start
            const endTime = end && props.yearSelectHide && !end.includes('2024.') ? `2024.${end}` : end
            // 1. type=weekrange
            if (inputValueType.value === typeList.WEEKRANGE) {
                const startWeek = `${dayjs(start).isoWeekYear()} 第${dayjs(start).isoWeek()}周`
                const endWeek = `${dayjs(end).isoWeekYear()} 第${dayjs(end).isoWeek()}周`
                return `${startWeek}${props.rangeSeparator}${endWeek}`
            }

            return props.format ? `${dayjs(startTime).format(props.format)}${props.rangeSeparator}${dayjs(endTime).format(props.format)}` : inputValue.value
        })
        // 最终的placeholder
        const placeholderResult = computed(() => {
            let {completion} = helpGetTimeFormat(props.timePicker.format);
            let inputResult = `${inputValue.value}${completion}`
            let inputResultFormat = props.format ? dayjs(inputResult).format(props.format) : inputValue.value
            // type=week
            if (inputValueType.value === typeList.WEEK && inputValue.value) {
                inputResult = inputValue.value.split('-')[0]
                inputResultFormat = `${dayjs(inputResult).isoWeekYear()} 第${dayjs(inputResult).isoWeek()}周`
            }
            let result = inputValue.value ? inputResultFormat : props.placeholder;
            switch (inputValueType.value) {
                case typeList.DATERANGE:
                case typeList.MONTHRANGE:
                case typeList.YEARRANGE:
                case typeList.DATETIMERANGE:
                case typeList.WEEKRANGE:
                    result = placeholderRange.value;
                    break
                case typeList.DATETIME:
                    result = placeholderDatetime.value;
                    break
            }
            return result;
        })

        // 有选中值时，格式化选中结果
        const formatInputResult = computed(() => {
            let inputResult = inputValue.value

            const {completion} = helpGetTimeFormat(props.timePicker.format);
            // 兼容自定义回显格式
            if ((props.format || inputValueType.value === typeList.WEEKRANGE) && inputValue.value) {
                inputResult = inputValueType.value.includes('range') ? inputValueFormatRange.value : dayjs(`${inputValue.value}${completion}`).format(props.format)
            }
            // 1. type=week
            if (inputValueType.value === typeList.WEEK && inputValue.value) {
                inputResult = inputValue.value.split('-')[0]
                inputResult = `${dayjs(inputResult).isoWeekYear()} 第${dayjs(inputResult).isoWeek()}周`
            }
            return inputResult
        })

        //input框中-最终的显示结果
        const formatDate = computed(() => {
            // debugger
            // let inputResult = inputValue.value
            //
            // const {completion} = helpGetTimeFormat(props.timePicker.format);
            // // 兼容自定义回显格式
            // if ((props.format || typeResult.value === typeList.WEEKRANGE) && inputValue.value) {
            //     inputResult = typeResult.value.includes('range') ? inputValueFormatRange.value : dayjs(`${inputValue.value}${completion}`).format(props.format)
            // }
            // // 1. type=week
            // if (inputValueType.value === typeList.WEEK && inputValue.value) {
            //     inputResult = inputValue.value.split('-')[0]
            //     inputResult = `${dayjs(inputResult).isoWeekYear()} 第${dayjs(inputResult).isoWeek()}周`
            // }
            return formatInputResult.value && !selfOpen.value ? formatInputResult.value : placeholderResult.value
        })

        // 看板内切换类型，当前选中时间所属的日期类型，在重新选择某一时间时更改（切换tabList不变）
        let inputValueType = ref(isShowTabSwitch.value ? `${props.typeSwitchSelected}${props.typeSwitchRange ? 'range' : ''}` : props.type)

        // 看版内切换类型 - 如果当前已有选中值（inputValue）所在看板跟当前展示看板不同时，不需要显示rangClass
        const otherTypeIgnoreRangeClass = computed(() => {
            return formatInputResult.value === placeholderResult.value && inputValueType.value !== typeResult.value
        })

        /*计算属性 - end*/

        // 看板内切换类型-设置默认选中项
        if (typeTabList.value?.length) {
            if (props.typeSwitchSelected) {
                const typeItem = typeTabList.value.find(item => item.id === props.typeSwitchSelected)
                typeSwitchSelected.value = typeItem?.id ? typeItem.id : typeTabList.value[0].id
            } else {
                typeSwitchSelected.value = typeTabList.value[0].id
            }
        }

        /*事件 - 选中*/
        const handleChange = (value: string, event: Event, lastClickPanelType: string) => {
            inputValue.value = value
            // isShowTabSwitch.value && (inputValueType.value = `${typeSwitchSelected.value}${props.typeSwitchRange ? 'range' : ''}`)
            // 1. 看板内切换 - 单看板
            if (isShowTabSwitch.value && props.typeSwitchRange && lastClickPanelType) {
                inputValueType.value = lastClickPanelType
            }

            // 2. 看板内切换 - 范围
            if (isShowTabSwitch.value && !props.typeSwitchRange) {
                inputValueType.value = typeSwitchSelected.value
            }

            let rValue = value;
            // 兼容隐藏年份选择时的返回格式
            if (props.yearSelectHide && typeResult.value === typeList.DATERANGE) {
                const rangeList = value.split('-')
                const rStart = rangeList?.length ? dayjs(rangeList[0]).format('MM.DD') : ''
                const rEnd = rangeList?.length > 1 ? dayjs(rangeList[1]).format('MM.DD') : ''
                rStart && rEnd && (rValue = `${rStart}-${rEnd}`)
            }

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
            // “添加时间段”已开启，再次选中某一时间，需要手动变更inputValueType.value
            if(props.toggleRange && isRangeItem.value && !inputValueType.value.includes('range')) {
                inputValueType.value = `${inputValueType.value}range`
            }

            if (startTime || endTime) {
                let {completion} = helpGetTimeFormat(props.timePicker.format);
                let start = props.format && startTime ? dayjs(`${startTime}${completion}`).format(props.format) : startTime
                let end = props.format && endTime ? dayjs(`${endTime}${completion}`).format(props.format) : endTime

                if (typeResult.value === typeList.WEEKRANGE) {
                    start && (start = `${dayjs(start).isoWeekYear()} 第${dayjs(start).isoWeek()}周`)
                    end && (end = `${dayjs(end).isoWeekYear()} 第${dayjs(end).isoWeek()}周`)
                }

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

        // 事件 - 看板内切换类型
        const handleTypeSwitchChange = ({id}) => {
            // 重置提示语
            placeholderRange.value = formatInputResult.value ? formatInputResult.value : props.placeholder
            emit('update:typeSwitchSelected', id)
            emit('typeSwitchChange', id)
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
            switch (typeResult.value) {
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
                    key={`${typeResult.value}_${dateKey.value}`}
                >
                    {typeTabList.value && !!typeTabList.value?.length &&
                        <div class={["date-type-switch-list", !typeResult.value.includes('range') ? 'switch-single' : '']}>
                            {props.typeSwitchRange && isRangeItem.value &&
                                <div class="date-type-switch-list__banner">
                                    <span class="line"></span><span>选择类型</span>
                                </div>}
                            <MTabs
                                data={typeTabList.value}
                                type="border"
                                v-model={typeSwitchSelected.value}
                                size="small"
                                onChange={handleTypeSwitchChange}
                            />
                        </div>}
                    {h(dateType.value, {
                        scopeStart,
                        scopeEnd,
                        ...props,
                        onChange: handleChange,
                        onCancle: blur,
                        onRangeSelected: handleRangeSelected,
                        onDatetimeSelected: handleDatetimeSelected,
                        onRangeChange: handleRangeChange,
                        toggleRange: props.toggleRange,
                        isRangeItem: isRangeItem.value,
                        ref: rangeRef,
                        type: typeResult.value,
                        typeResult: typeResult.value,
                        inputValueType: inputValueType.value,
                        otherTypeIgnoreRangeClass: otherTypeIgnoreRangeClass.value
                    }, slots)}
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
