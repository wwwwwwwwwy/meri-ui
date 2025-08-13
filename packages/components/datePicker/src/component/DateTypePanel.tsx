/*
 * @Description: 日选择
 */
import dayjs from './compatibleDayjs';
import _, {at} from 'lodash';
import {defineComponent, h, PropType, computed, ref, watch} from 'vue';
import {IconMeriComponentArrowLeft, IconMeriComponentArrowRight} from "meri-icon";
import MSelect from "../../../select";
import {helpGetIsRange, helpGetRangeSelectResult, helpGetDefaultValue, helpGetTdCurrentClassName} from './dateTool';
import {DaterangePanelProps} from './DaterangePanelProps'
import {typeList} from "../DatePickerProps";

const DateTypePanel = defineComponent({
    name: "DateTypePanel",
    props: DaterangePanelProps,
    emits: ['change', 'handleMouseenter', 'handlePanelShowChange'],
    components: {
        IconMeriComponentArrowLeft,
        IconMeriComponentArrowRight,
        MSelect
    },
    setup: function (props, {slots, attrs, emit}) {
        // 当前年
        const currentYear = attrs.yearSelectHide ? 2024 : new Date().getFullYear();
        // 当前月
        const currentMonth = !attrs.modelValue && attrs.yearSelectHide ? 1 : new Date().getMonth() + 1;
        // 看板选中年份 - 默认选中当前年(注意：设置隐藏年份选择时，默认选中2024年，为了保证2月显示29天)
        let selectedYear = ref(currentYear.toString());
        // 看板选中月份 - 默认选中当前月
        let selectedMonth = ref(currentMonth.toString());
        // 看板选中日
        let selectedDate = ref();
        // 当前选中结果
        let selectedResult = ref('');
        // 周列表
        const weeks = ['一', '二', '三', '四', '五', '六', '日'];
        // 区间 - 开始时间选中结果
        const startTimeResult = ref('');
        // 区间 - 结束时间选中结果
        const endTimeResult = ref('');
        // type=week，当前hover的周数
        const weekHoverNumber = ref(0)
        // 周 - 单个 - 选中结果
        const weekSelectedResult = ref({})

        interface DayItem {
            id: number,
            value: string,
            type?: string,
            actualMonth?: number,
            actualYear?: number,
            disabled?: Boolean,
            scopeEndDisabled?: Boolean,
            scopeStartDisabled?: Boolean,
            week?: number,
            weekYear?: number
        }

        // 范围 - 结束日期年、月下拉框选中项
        if (props.isRange && props.rangeType === 'end') {
            // 跨年
            if (currentMonth === 12) {
                selectedMonth.value = '1';
                selectedYear.value = (currentYear + 1).toString()
            } else {
                selectedMonth.value = (currentMonth + 1).toString();
            }
        }

        // 手动设置了看板的默认选中年月
        let panelDefaultDate = attrs.panelDefaultDate as string
        attrs.yearSelectHide && panelDefaultDate && (panelDefaultDate = `2024.${panelDefaultDate}`)
        if (panelDefaultDate && dayjs(panelDefaultDate).isValid()) {
            selectedYear.value = dayjs(panelDefaultDate).year().toString()
            selectedMonth.value = (dayjs(panelDefaultDate).month() + 1).toString()
        }

        // 设置默认选中项
        if (attrs.type === attrs.inputValueType && attrs.modelValue) {
            let selectModelValue = attrs.modelValue as string
            if (attrs.type === typeList.WEEK) {
                selectModelValue = selectModelValue.split('-')[0]
            }
            let {
                year,
                month,
                date,
                singleResult,
                start,
                end,
            } = helpGetDefaultValue(selectModelValue, props.isRange, props.selectTime, props.selectResult.startTime, 'YYYY.MM.DD');

            year && (selectedYear.value = attrs.yearSelectHide ? '2024' : year);
            month && (selectedMonth.value = month);
            date && (selectedDate.value = date);
            if (props.isRange) {
                startTimeResult.value = start && attrs.yearSelectHide && !start.includes('2024.') ? `2024.${start}` : start;
                endTimeResult.value = end && attrs.yearSelectHide && !end.includes('2024.') ? `2024.${end}` : end;
            } else {
                selectedResult.value = singleResult;
            }
        }

        // 帮助 - 是否是今天
        const helpGetIsToday = ({value, actualMonth, actualYear}: DayItem) => {
            const selectedDay = dayjs(`${actualYear}.${actualMonth}.${value}`).format('YYYY.MM.DD');
            return dayjs().format('YYYY.MM.DD') === selectedDay;
        }

        // 帮助 - 是否是当前选中天
        const helpGetIsCurrent = ({value, actualMonth, actualYear, weekYear, week}: DayItem) => {
            // 1.选择单独周
            if (attrs.type === typeList.WEEK) {
                let isoWeekYear = dayjs(selectedResult.value).isoWeekYear()
                let isoWeek = dayjs(selectedResult.value).isoWeek()
                return selectedResult.value && (weekYear === isoWeekYear && isoWeek === week)
            } else if (attrs.type === typeList.WEEKRANGE) {
                // 2. 选择周范围
                let isoWeekYearStart = dayjs(startTimeResult.value).isoWeekYear()
                let isoWeekStart = dayjs(startTimeResult.value).isoWeek()
                let isoWeekYearEnd = dayjs(endTimeResult.value).isoWeekYear()
                let isoWeekStarEnd = dayjs(endTimeResult.value).isoWeek()
                return (startTimeResult.value && isoWeekYearStart === weekYear && isoWeekStart === week) || (endTimeResult.value && isoWeekYearEnd === weekYear && isoWeekStarEnd === week)
            } else {
                const currentDay = dayjs(`${actualYear}.${actualMonth}.${value}`).format('YYYY.MM.DD');
                if (!props.isRange) {
                    return selectedResult.value === currentDay
                }
                return startTimeResult.value === currentDay || endTimeResult.value === currentDay;
            }
        }

        // 帮助 - 周 - 是否是周一或者周日
        const helpGetWeekBorder = ({value, actualMonth, actualYear}: DayItem) => {
            const currentDay = dayjs(`${actualYear}.${actualMonth}.${value}`).day();
            return {
                start: currentDay === 1,
                end: currentDay === 0
            }
        }


        /*计算属性 - start*/
        // scope开始结束时间
        const rScope = computed(() => {
            const iScopeStart = attrs.scopeStart && attrs.scopeStart?.split(' ')?.length ? attrs.scopeStart?.split(' ')[0] : ''
            const iScopeEnd = attrs.scopeEnd && attrs.scopeEnd?.split(' ')?.length ? attrs.scopeEnd?.split(' ')[0] : ''
            const scopeStart = iScopeStart && dayjs(iScopeStart as string).isValid() ? dayjs(iScopeStart as string).format('YYYY.MM.DD') : ''
            const scopeEnd = iScopeEnd && dayjs(iScopeEnd as string).isValid() ? dayjs(iScopeEnd as string).format('YYYY.MM.DD') : ''
            return {
                start: scopeStart,
                end: scopeEnd
            }
        })

        // 年月下拉选择左右切换箭头是否禁用
        const switchArrowDisabled = computed(() => {
            const rScopeDate = rScope.value.start ? dayjs(rScope.value.start).format('YYYY.MM') : ''
            const eScopeDate = rScope.value.end ? dayjs(rScope.value.end).format('YYYY.MM') : ''
            const rScopeYear = rScope.value.start ? dayjs(rScope.value.start).format('YYYY') : ''
            const eScopeYear = rScope.value.end ? dayjs(rScope.value.end).format('YYYY') : ''
            return {
                yearLeftDisabled: rScope.value.start && parseInt(selectedYear.value) - 1 < parseInt(rScopeYear),
                yearRightDisabled: rScope.value.end && parseInt(selectedYear.value) + 1 > parseInt(eScopeYear),
                monthLeftDisabled: rScopeDate && dayjs(`${selectedYear.value}.${parseInt(selectedMonth.value) - 1}`).isBefore(dayjs(rScopeDate)),
                monthRightDisabled: eScopeDate && dayjs(`${selectedYear.value}.${parseInt(selectedMonth.value) + 1}`).isAfter(dayjs(eScopeDate))
            }
        })

        // 年份列表
        let years = computed(() => {
            const rScopeYear = rScope.value.start ? dayjs(rScope.value.start).format('YYYY') : ''
            const eScopeYear = rScope.value.end ? dayjs(rScope.value.end).format('YYYY') : ''
            let list = [];
            for (let i = 1900; i <= 2050; i++) {
                list.push({
                    id: i.toString(),
                    name: `${i}年`,
                    disabled: (rScopeYear && i < parseInt(rScopeYear)) || (eScopeYear && i > parseInt(eScopeYear))
                });
            }
            return list;
        })
        // 月份列表
        let months = computed(() => {
            const rScopeDate = rScope.value.start ? dayjs(rScope.value.start).format('YYYY.MM') : ''
            const eScopeDate = rScope.value.end ? dayjs(rScope.value.end).format('YYYY.MM') : ''
            let list = [];
            for (let i = 1; i <= 12; i++) {
                list.push({
                    id: i.toString(),
                    name: `${i}月`,
                    disabled: (rScopeDate && dayjs(`${selectedYear.value}.${i}`).isBefore(dayjs(rScopeDate))) || (eScopeDate && dayjs(`${selectedYear.value}.${i}`).isAfter(dayjs(eScopeDate)))
                });
            }
            return list;
        })


        // 某一月的日列表
        let rows = computed(() => {
            // 后一个月
            const nextMonth = parseInt(selectedMonth.value) + 1 > 12 ? 1 : parseInt(selectedMonth.value) + 1;
            // 前一个月
            const preventMonth = parseInt(selectedMonth.value) - 1 === 0 ? 12 : parseInt(selectedMonth.value) - 1;
            // 前一个月的最后一天
            const preventMonthEndDay = dayjs(`${selectedYear.value}.${preventMonth}.01`).endOf('month').date();
            // 当前选中月的最后一天
            const currentMonthEndDay = dayjs(`${selectedYear.value}.${selectedMonth.value}.01`).endOf('month').date();
            // 选中月第一天为周几
            let firstDayWeek = dayjs(`${selectedYear.value}.${selectedMonth.value}.01`).day() as any;
            firstDayWeek === 0 && (firstDayWeek = 7)
            firstDayWeek = firstDayWeek - 1
            let list: DayItem[] = [];
            for (let i = 0; i < 42; i++) {
                let item: DayItem = {id: 0, value: ''}
                // 1. 选择单独的某一天：前后补充临近月份的数据；2. 选择范围：前后补充空格
                if (firstDayWeek > i) {
                    // if (!props.isRange) {
                    // 1. 前面空白补充上个月的信息（当前选中月是否是1月份）
                    let preventDayItem = preventMonthEndDay - (firstDayWeek - i) + 1;
                    item = {
                        id: preventDayItem,
                        // value: preventDayItem < 10 ? `0${preventDayItem}` : (preventDayItem).toString(),
                        value: (preventDayItem).toString(),
                        type: 'prevent',
                        actualMonth: preventMonth,
                        actualYear: attrs.yearSelectHide ? 2024 : (parseInt(selectedMonth.value) === 1 ? parseInt(selectedYear.value) - 1 : parseInt(selectedYear.value)),
                    };
                    // }
                } else if (currentMonthEndDay + firstDayWeek <= i) {
                    // if (!props.isRange) {
                    // 2. 后面空白补充下个月的信息（当前选中月是否是12月份）
                    let nextDayItem = i - (currentMonthEndDay + firstDayWeek) + 1;
                    item = {
                        id: nextDayItem,
                        // value: nextDayItem < 10 ? `0${nextDayItem}` : (nextDayItem).toString(),
                        value: (nextDayItem).toString(),
                        type: 'next',
                        actualMonth: nextMonth,// 当前节点真实的月份，用于区分看板选中月
                        actualYear: attrs.yearSelectHide ? 2024 : (parseInt(selectedMonth.value) > 11 ? parseInt(selectedYear.value) + 1 : parseInt(selectedYear.value))
                    }
                    // }
                } else {
                    const dayItem = i + 1 - firstDayWeek;
                    item = {
                        id: dayItem,
                        // value: dayItem < 10 ? `0${dayItem}` : (dayItem).toString(),
                        value: (dayItem).toString(),
                        type: '',
                        actualMonth: parseInt(selectedMonth.value),
                        actualYear: parseInt(selectedYear.value)
                    }
                }
                // 3.判断是否禁用
                if (item.value) {
                    const scopeStart = rScope.value.start
                    const scopeEnd = rScope.value.end
                    const actualValue = `${item.actualYear}.${item.actualMonth}.${item.value}`;
                    item.disabled = (!!scopeStart && dayjs(actualValue).isBefore(dayjs(scopeStart))) ||
                        (!!scopeEnd && dayjs(actualValue).isAfter(dayjs(scopeEnd as string)))

                    // 日范围且maxAllowedDays存在
                    let maxAllowedDays: number = attrs.maxAllowedDays ? (attrs.maxAllowedDays as number - 1) : 0;
                    if (props.isRange && maxAllowedDays && props.selectResult.startTime && !props.selectResult.endTime) {
                        (dayjs(actualValue).isAfter(dayjs(props.selectResult.startTime).add(maxAllowedDays, 'day')) || dayjs(actualValue).isBefore(dayjs(props.selectResult.startTime).subtract(maxAllowedDays, 'day'))) && (item.disabled = true)
                    }

                    item.scopeEndDisabled = !!attrs.scopeStart && (dayjs(actualValue).add(1, 'day').format('YYYY.MM.DD') === attrs.scopeStart) || actualValue === '2051.1.7';
                    item.scopeStartDisabled = !!attrs.scopeEnd && (dayjs(actualValue).subtract(1, 'day').format('YYYY.MM.DD') === attrs.scopeEnd) || actualValue === '1899.12.31'
                }
                // 4.获取当前是当年第几周
                if (attrs.type === typeList.WEEK || attrs.type === typeList.WEEKRANGE) {
                    const currentItem = `${item.actualYear}-${item.actualMonth}-${item.value}`
                    item.week = dayjs(currentItem).isoWeek()
                    item.weekYear = dayjs(currentItem).isoWeekYear()
                }
                list.push(item)
            }
            // 修改为二维数组
            return _.chunk(list, 7);
        });
        /*计算属性 - end*/

        // 监听绑定值的变化
        watch(() => attrs.modelValue, (newValue: any, oldValue: any) => {
            selectedResult.value = newValue;
        })

        // 监听开始、结束时间(区间)
        watch(() => props.selectTime, (newValue: any, oldValue: any) => {
            if (props.isRange) {
                startTimeResult.value = newValue.startTime;
                endTimeResult.value = newValue.endTime;
            }
        }, {deep: true})

        // 监听年份变更
        watch(() => selectedYear.value, (newValue: any) => {
            if (attrs.yearSelectHide) return
            // 当前选中月的第一天
            let startTime = dayjs(`${newValue}.${selectedMonth.value}.01`).format('YYYY.MM.DD');
            // 当前选中月的最后一天
            let endTime = dayjs(startTime).endOf('month').format('YYYY.MM.DD')
            // 看板上的第一个单元格对象
            let panelFirstItem = rows.value[0][0]
            let panelLastItem = rows.value[5][6]

            const startTimeA = `${panelFirstItem.actualYear}.${panelFirstItem.actualMonth}.${panelFirstItem.value}`
            const endTimeA = `${panelLastItem.actualYear}.${panelLastItem.actualMonth}.${panelLastItem.value}`
            emit('handlePanelShowChange', {startTime, endTime, startTimeA, endTimeA})
        }, {immediate: true})

        // 监听月份变更
        watch(() => selectedMonth.value, (newValue: any) => {
            // 当前选中月的第一天
            let startTime = dayjs(`${selectedYear.value}.${newValue}.01`).format('YYYY.MM.DD');
            // 当前选中月的最后一天
            let endTime = dayjs(startTime).endOf('month').format('YYYY.MM.DD')
            // 看板上的第一个单元格对象
            const panelFirstItem = rows.value[0][0]
            const panelLastItem = rows.value[5][6]
            const startTimeA = `${panelFirstItem.actualYear}.${panelFirstItem.actualMonth}.${panelFirstItem.value}`
            const endTimeA = `${panelLastItem.actualYear}.${panelLastItem.actualMonth}.${panelLastItem.value}`
            emit('handlePanelShowChange', {startTime, endTime, startTimeA, endTimeA})
        }, {immediate: true})

        /*事件 - 开始*/
        // 事件 - 天选中事件
        const handleDayClick = ({
                                    value,
                                    actualMonth,
                                    actualYear,
                                    disabled,
                                    type,
                                    week,
                                    weekYear
                                }: DayItem, event: Event) => {
            // 空白、禁用直接返回
            if (!value || disabled) return;
            selectedDate.value = value;
            let selectValue = dayjs(`${actualYear}.${actualMonth}.${value}`).format('YYYY.MM.DD');
            if (!props.isRange) {
                // 1. 单选
                selectedResult.value = selectValue;

                if (attrs.type === typeList.WEEK) {
                    selectValue = `${dayjs(selectValue).isoWeekday(1).format('YYYY.MM.DD')}-${dayjs(selectValue).isoWeekday(7).format('YYYY.MM.DD')}`
                }

                emit('change', selectValue, event);
            } else {
                // 2. 时间区间
                let {
                    startTime,
                    endTime
                } = helpGetRangeSelectResult(startTimeResult.value  || props.selectResult.startTime, endTimeResult.value || props.selectResult.endTime, selectValue);


                if (attrs.type === typeList.WEEKRANGE) {
                    startTime && (startTime = dayjs(startTime).isoWeekday(1).format('YYYY.MM.DD'))
                    endTime && (endTime = dayjs(endTime).isoWeekday(7).format('YYYY.MM.DD'))
                }

                emit('change', {startTime, endTime}, selectValue, type, attrs.type);
            }
        }

        // 帮助 - 年份切换时，重新设置选中月份
        const helpResetSelectMonth = () => {
            const rScopeYear = rScope.value.start ? dayjs(rScope.value.start).format('YYYY') : ''
            const eScopeYear = rScope.value.end ? dayjs(rScope.value.end).format('YYYY') : ''
            const rScopeMonth = rScope.value.start ? dayjs(rScope.value.start).month() + 1 : ''
            const eScopeMonth = rScope.value.end ? dayjs(rScope.value.end).month() + 1 : ''
            //1. 切换到scope开始时间所在年份
            if (rScopeMonth && rScopeYear === selectedYear.value && parseInt(selectedMonth.value) < rScopeMonth) {
                selectedMonth.value = rScopeMonth.toString()
            }
            //2. 切换到scope结束时间所在年份
            if (eScopeMonth && eScopeYear === selectedYear.value && parseInt(selectedMonth.value) > eScopeMonth) {
                selectedMonth.value = '1'
            }
        }

        // 事件 - 年份切换
        const handleYearChange = (type: string) => {
            const year = parseInt(selectedYear.value);
            if (type === 'minus' && year > 1900) {
                selectedYear.value = (year - 1).toString();
            }
            if (type === 'add' && year < 2050) {
                selectedYear.value = (year + 1).toString();
            }
            if (year >= 1900 && year <= 2050) {
                helpResetSelectMonth()
            }
        }
        // 事件 - 月份切换
        const handleMonthChange = (type: string) => {
            const month = parseInt(selectedMonth.value);
            if (type === 'minus') {
                if (month > 1) {
                    // 1.1 当前大于1月，直接减1
                    selectedMonth.value = (month - 1).toString();
                } else {
                    // 1.2 当前为1月，再减切换到上一年12月
                    selectedYear.value = attrs.yearSelectHide ? '2024' : (parseInt(selectedYear.value) - 1).toString();
                    selectedMonth.value = '12'
                }
            }
            if (type === 'add') {
                // 2.1 当前小于12月，直接加1
                if (month < 12) {
                    selectedMonth.value = (month + 1).toString();
                } else {
                    // 2.2 当前为12月，再加切换到下一年1月
                    selectedYear.value = attrs.yearSelectHide ? '2024' : (parseInt(selectedYear.value) + 1).toString();
                    selectedMonth.value = '1'
                }
            }
        }

        // 事件(区间) - 单元格鼠标移入事件
        const handleDayMouseenter = ({value, actualMonth, actualYear, disabled, week}: DayItem) => {
            weekHoverNumber.value = week as number
            const {startTime, endTime} = props.selectResult || {};
            // 无需处理鼠标移入事件：1.日期单选；2.开始、结束时间都已选择；3.前后补充的非本月数据；4.禁用
            if ((startTime && endTime) || !value || disabled) return;

            let hoverLastValue = dayjs(`${actualYear}.${actualMonth}.${value}`).format('YYYY.MM.DD');

            emit('handleMouseenter', hoverLastValue)
        }

        // 事件(type=week) - 单元格鼠标移出事件
        const handleDayMouseleave = () => {
            weekHoverNumber.value = 0
        }

        /*事件 - 结束*/

        const renderUI = () => {
            // 年下拉框插槽内容
            const yearSelectSlot = {
                trigger: (scope: any) => {
                    return (
                        <div
                            ref="yearSelect"
                            class="year__select"
                        >
                            {scope.list.map((o: any) => {
                                return (<span
                                    key={o.id}
                                    class="select-item"
                                >{o.name}</span>)
                            })}
                        </div>
                    )
                },
                nodeSlot: (node: any) => {
                    return (node.disabled && attrs.scopeDisabledTipsText ? <m-popover
                        content={attrs.scopeDisabledTipsText}
                        theme="darkTransparent"
                        show-arrow={false}
                        enterable={false}
                    >
                        <span class="date-picker-select-node">{node.name}</span>
                    </m-popover> : <span class="date-picker-select-node">{node.name}</span>)
                }
            }

            // 月下拉插槽内容
            const monthSelectSlot = {
                trigger: (scope: any) => {
                    return (
                        <div
                            ref="monthSelect"
                            class="month__select"
                        >
                            {scope.list.map((o: any) => {
                                return (<span
                                    key={o.id}
                                    class="select-item"
                                >{o.name}</span>)
                            })}
                        </div>
                    )
                },
                nodeSlot: (node: any) => {
                    return (node.disabled && attrs.scopeDisabledTipsText ? <m-popover
                        content={attrs.scopeDisabledTipsText}
                        theme="darkTransparent"
                        show-arrow={false}
                        enterable={false}
                    >
                        <span class="date-picker-select-node">{node.name}</span>
                    </m-popover> : <span class="date-picker-select-node">{node.name}</span>)
                }
            }

            const getSwitchArrowUI = (type: string, disabled: any, status: string) => {
                let activeDom = (<div class="arrow-icon-box">
                    {status === 'minus' ? <IconMeriComponentArrowLeft
                        color="#8B949E"
                        onClick={() => {
                            type === 'year' ? handleYearChange(status) : handleMonthChange('minus')
                        }}
                    /> : <IconMeriComponentArrowRight
                        color="#8B949E"
                        onClick={() => {
                            type === 'year' ? handleYearChange(status) : handleMonthChange('add')
                        }}
                    />
                    }
                </div>);
                let disabledDom = (
                    <m-popover
                        content={attrs.scopeDisabledTipsText}
                        theme="darkTransparent"
                        show-arrow={false}
                        enterable={false}
                    >
                        <div class="arrow-icon-box disabled">
                            {status === 'minus' ? <IconMeriComponentArrowLeft color="#e1e5eb"/> :
                                <IconMeriComponentArrowRight color="#e1e5eb"/>}
                        </div>
                    </m-popover>
                );
                let borderDisabledDom = (<div class="arrow-icon-box disabled">
                    {status === 'minus' ? <IconMeriComponentArrowLeft color="#e1e5eb"/> :
                        <IconMeriComponentArrowRight color="#e1e5eb"/>}
                </div>)
                // 边界情况下的禁用：左侧切换到1900年，右侧切换到2050年
                let yearInt = parseInt(selectedYear.value)
                let monthInt = parseInt(selectedMonth.value)
                let borderYear = type === 'year' && ((yearInt === 1900 && status === 'minus') || (yearInt === 2050 && status === 'add'))
                let borderMonth = type === 'month' && ((yearInt === 1900 && monthInt === 1 && status === 'minus') || (yearInt === 2050 && monthInt === 12 && status === 'add'))

                return disabled ? (attrs.scopeDisabledTipsText ? disabledDom : borderDisabledDom) : (borderYear || borderMonth ? borderDisabledDom : activeDom)
            }

            // type=week,node节点
            const getWeekNodeTextUI = (tdItem: any) => {
                const weekNode = <m-popover
                    content={`${tdItem.weekYear} 第${tdItem.week}周`}
                    theme="darkTransparent"
                    show-arrow={false}
                    enterable={false}
                >
                    <span
                        class={[
                            "date-node__text",
                            "week",
                            helpGetIsToday(tdItem) && 'today',
                            helpGetIsCurrent(tdItem) && 'current',
                            helpGetWeekBorder(tdItem).start && 'weekstart',
                            helpGetWeekBorder(tdItem).end && 'weekend',
                            tdItem.type && 'other',
                            tdItem.disabled && 'disabled',
                            tdItem.week === weekHoverNumber.value && 'weekhover'
                        ]}
                        onClick={(event: Event) => {
                            handleDayClick(tdItem, event)
                        }}
                        onMouseenter={() => {
                            handleDayMouseenter(tdItem)
                        }}
                        onMouseleave={() => {
                            handleDayMouseleave()
                        }}
                    >{tdItem.value}</span>
                </m-popover>
                return weekNode
            }


            // UI - 下版内容
            const contentUI = (
                <div class="m-date-panel__content">
                    <div class={['m-date-panel__content_header', attrs.yearSelectHide ? '' : 'date']}>
                        {/*切换年*/}
                        {!attrs.yearSelectHide && (<div class="year">
                            {getSwitchArrowUI('year', switchArrowDisabled.value.yearLeftDisabled, 'minus')}
                            <MSelect
                                size="auto"
                                v-slots={yearSelectSlot}
                                v-model={selectedYear.value}
                                options={years.value}
                                virtual
                                onChange={helpResetSelectMonth}
                            />
                            {getSwitchArrowUI('year', switchArrowDisabled.value.yearRightDisabled, 'add')}
                        </div>)}
                        {/*切换月*/}
                        <div class="month">
                            {getSwitchArrowUI('month', switchArrowDisabled.value.monthLeftDisabled, 'minus')}
                            <MSelect
                                size="auto"
                                virtual
                                v-slots={monthSelectSlot}
                                v-model={selectedMonth.value}
                                options={months.value}
                            />
                            {getSwitchArrowUI('month', switchArrowDisabled.value.monthRightDisabled, 'add')}
                        </div>
                    </div>
                    <div class="m-date-panel__content_body">
                        <table
                            cellspacing="0"
                            cellpadding="0"
                        >
                            <tr>{weeks.map(o => (<th>{o}</th>))}</tr>
                            {
                                rows.value.map(o => {
                                    return (
                                        <tr>
                                            {o.map(tdItem => (<td
                                                class={[helpGetIsRange(
                                                    `${tdItem.actualYear}.${tdItem.actualMonth}.${tdItem.value}`,
                                                    props.selectResult,
                                                    props.hoverLastValue,
                                                    props.rangeType,
                                                    'YYYY.MM.DD',
                                                    props.otherPanelShow,
                                                    props.currentPanelShow,
                                                    weekHoverNumber.value,
                                                    attrs.type as string
                                                ) && !attrs.otherTypeIgnoreRangeClass ? 'range' : '',
                                                    helpGetTdCurrentClassName(
                                                        props.isRange,
                                                        props.selectResult,
                                                        `${tdItem.actualYear}.${tdItem.actualMonth}.${tdItem.value}`
                                                    )
                                                ]}
                                            >
                                                <div
                                                    class={['date-node',
                                                        tdItem.disabled && 'node-disabled',
                                                        tdItem.disabled && tdItem.scopeEndDisabled && 'scope-end-disabled',
                                                        tdItem.disabled && tdItem.scopeStartDisabled && 'scope-start-disabled'
                                                    ]}
                                                >
                                                    {tdItem.disabled && attrs.scopeDisabledTipsText ? <m-popover
                                                        content={attrs.scopeDisabledTipsText}
                                                        theme="darkTransparent"
                                                        show-arrow={false}
                                                        enterable={false}
                                                    >
                                                         <span
                                                             class={[
                                                                 "date-node__text",
                                                                 helpGetIsToday(tdItem) && 'today',
                                                                 helpGetIsCurrent(tdItem) && 'current',
                                                                 tdItem.type && 'other',
                                                                 tdItem.disabled && 'disabled'
                                                             ]}
                                                         >{tdItem.value}</span>
                                                    </m-popover> : ((attrs.type === typeList.WEEK || attrs.type === typeList.WEEKRANGE) ? getWeekNodeTextUI(tdItem) :
                                                        <span
                                                            class={[
                                                                "date-node__text",
                                                                helpGetIsToday(tdItem) && 'today',
                                                                helpGetIsCurrent(tdItem) && 'current',
                                                                tdItem.type && 'other',
                                                                tdItem.disabled && 'disabled'
                                                            ]}
                                                            onClick={(event: Event) => {
                                                                handleDayClick(tdItem, event)
                                                            }}
                                                            onMouseenter={() => {
                                                                handleDayMouseenter(tdItem)
                                                            }}
                                                        >{tdItem.value}</span>)}
                                                    {helpGetIsToday(tdItem) &&
                                                        <span class="date-node__dot"></span>}
                                                </div>
                                            </td>))}
                                        </tr>
                                    )
                                })
                            }
                        </table>
                    </div>
                    <div class="m-date-picker__content_footer"></div>
                </div>
            )
            return (
                <div
                    class={[
                        'm-date-panel',
                    ]}
                >
                    {contentUI}
                </div>
            )
        }
        return {
            renderUI,
            selectedYear,
            selectedMonth
        }
    },
    render() {
        return this.renderUI();
    }
})
export default DateTypePanel;