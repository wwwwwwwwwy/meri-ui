/*
 * @Description: 日选择
 */
import {defineComponent, h, PropType, computed, ref, watch} from 'vue';
import {IconMeriComponentArrowLeft, IconMeriComponentArrowRight} from "meri-icon";
import dayjs from 'dayjs';
import _ from 'lodash';
import MSelect from "../../../select";
import {helpGetIsRange} from './dateTool';

const DateTypePanel = defineComponent({
    name: "DateTypePanel",
    props: {
        // 是否是选择范围
        isRange: {
            type: Boolean,
            default: false,
        },
        // 日期范围：开始时间/结束时间
        rangeType: {
            type: String,
            default: ''
        },
        // 最终的开始、结束时间
        selectResult: {
            type: Object,
            default: () => ({})
        },
        // 最后一个Hover的时间
        hoverLastValue: {
            type: String,
            default: ''
        },
        // 时间范围 - 当前面板选中的开始、结束时间
        selectTime: {
            type: Object,
            default: () => ({})
        }
    },
    emits: ['change', 'handleMouseenter'],
    components: {
        IconMeriComponentArrowLeft,
        IconMeriComponentArrowRight,
        MSelect
    },
    setup: function (props, {slots, attrs, emit}) {
        // 当前年
        const currentYear = new Date().getFullYear();
        // 当前月
        const currentMonth = new Date().getMonth() + 1;
        // 当前日
        const currentDate = ref();
        // 看板选中年份 - 默认选中当前年
        let selectedYear = ref(currentYear);
        // 看板选中月份 - 默认选中当前月
        let selectedMonth = ref(currentMonth);
        // 看板选中日
        let selectedDate = ref();
        // 当前选中结果
        let selectedResult = ref('');
        // 周列表
        const weeks = ['日', '一', '二', '三', '四', '五', '六'];
        // 区间 - 开始时间选中结果
        const startTimeResult = ref('');
        // 区间 - 结束时间选中结果
        const endTimeResult = ref('');

        // 范围 - 结束日期年、月下拉框选中项
        if (props.isRange && props.rangeType === 'end') {
            selectedMonth.value = currentMonth + 1;
        }

        // 设置默认选中项
        if (!props.isRange) {
            // 1. 单选
            const modelValue = attrs.modelValue || '';
            const selectModelValue = dayjs(modelValue as string);
            if (modelValue && selectModelValue.isValid()) {
                selectedYear.value = selectModelValue.year();
                selectedMonth.value = selectModelValue.month() + 1;
                selectedDate.value = selectModelValue.date();
                selectedResult.value = selectModelValue.format('YYYY.MM.DD');
            }
        } else {
            // 2. 范围
            const {startTime, endTime} = props.selectTime;
            //1. 开始时间在当前面板上
            if (startTime) {
                selectedYear.value = dayjs(startTime).year();
                selectedMonth.value = dayjs(startTime).month() + 1;
                startTimeResult.value = startTime;
            }

            //2. 结束时间都在当前面板上
            if (startTime && endTime) {
                endTimeResult.value = endTime;
            }

            //3. 开始、结束时间都未在当前面板上，但有选中项，默认选中第一个面板选中的下一个月
            if (!(startTime || endTime) && props.selectResult.startTime) {
                selectedYear.value = dayjs(props.selectResult.startTime).year();
                selectedMonth.value = dayjs(props.selectResult.startTime).month() + 2;

            }
        }


        // 帮助 - 是否是今天
        const helpGetIsToday = (day: string) => {
            const selectedDay = dayjs(`${selectedYear.value}.${selectedMonth.value}.${day}`).format('YYYY.MM.DD');
            return day && (dayjs().format('YYYY.MM.DD')) === selectedDay;
        }

        // 帮助 - 是否是当前选中天
        const helpGetIsCurrent = (day: string) => {
            const currentDay = dayjs(`${selectedYear.value}.${selectedMonth.value}.${day}`).format('YYYY.MM.DD');
            if (!props.isRange) {
                return day && (selectedResult.value === currentDay);
            }
            return day && (startTimeResult.value === currentDay || endTimeResult.value === currentDay);
        }

        // 帮助 - 当前是否在区间内(待删除)
        // const helpGetIsRange = (day: string) => {
        //     const selectedDay = dayjs(`${selectedYear.value}.${selectedMonth.value}.${day}`).format('YYYY.MM.DD');
        //     const {startTime = '', endTime = '', type = ''} = props.selectResult || {};
        //     const currentSelect = startTime || endTime;
        //     const hoverLastValue = props.hoverLastValue || ''
        //
        //     if (!(currentSelect && day) || (!hoverLastValue && startTime && !endTime)) return false;
        //     // 开始时间、结束时间都已选中
        //     if (startTime && endTime) {
        //         // 该判断用于解决：当选中项都在同一个面板时，两个面板都显示标识颜色的问题
        //         if (!type || (props.rangeType === 'start' && type === 'allFirst') || (props.rangeType === 'end' && type === 'allSecond')) {
        //             return selectedDay >= startTime && selectedDay <= endTime;
        //         }
        //         return false;
        //     }
        //
        //     // 仅仅选择了一个时间，hover时需更改背景色
        //     if (hoverLastValue <= currentSelect) {
        //         return selectedDay >= hoverLastValue && selectedDay <= currentSelect;
        //     } else {
        //         return selectedDay >= currentSelect && selectedDay <= hoverLastValue;
        //     }
        // }

        /*计算属性 - start*/
        // 年份列表
        let years = computed(() => {
            let list = [];
            for (let i = 1900; i <= 2050; i++) {
                list.push({id: i, name: `${i}年`});
            }
            return list;
        })
        // 月份列表
        let months = computed(() => {
            let list = [];
            for (let i = 1; i <= 12; i++) {
                list.push({id: i, name: `${i}月`});
            }
            return list;
        })
        // 某一月的日列表
        let rows = computed(() => {
            // 当前选中月的最后一天
            const monthEndDay = dayjs(`${selectedYear.value}.${selectedMonth.value}.01`).endOf('month').date()
            // 选中月第一天为周几
            const firstDayWeek = dayjs(`${selectedYear.value}.${selectedMonth.value}.01`).day();
            let list = [];
            for (let i = 0; i < 42; i++) {
                // 前后补充空格
                if (firstDayWeek > i || monthEndDay + firstDayWeek <= i) {
                    list.push('');
                } else {
                    const dayItem = i + 1 - firstDayWeek;
                    list.push(dayItem < 10 ? `0${dayItem}` : (dayItem).toString());
                }
            }
            // 修改为二维数组
            return _.chunk(list, 7);
        });
        /*计算属性 - end*/

        // 监听绑定值的变化
        watch(() => attrs.modelValue, (newValue: any, oldValue: any) => {
            selectedResult.value = newValue;
        })

        // 监听开始、结束时间
        watch(() => props.selectTime, (newValue: any, oldValue: any) => {
            if (props.isRange) {
                startTimeResult.value = newValue.startTime;
                endTimeResult.value = newValue.endTime;
            }
        }, {deep: true})

        /*事件 - 开始*/
        // 事件 - 天选中事件
        const handleDayClick = (day: string, event: Event) => {
            selectedDate.value = day;
            const selectValue = dayjs(`${selectedYear.value}.${selectedMonth.value}.${day}`).format('YYYY.MM.DD');
            if (!props.isRange) {
                // 1. 单选
                selectedResult.value = selectValue;
                emit('change', selectValue, event);
            } else {
                // 2. 时间区间
                if (!startTimeResult.value && !endTimeResult.value) {// (1)开始时间、结束时间都未选择
                    startTimeResult.value = selectValue;
                } else if (startTimeResult.value && endTimeResult.value) {// (2)开始时间、结束时间都已被选择
                    // 替换结束时间
                    if (endTimeResult.value <= selectValue) {
                        endTimeResult.value = selectValue;
                    } else {
                        // 替换开始时间
                        startTimeResult.value = selectValue;
                    }
                } else {
                    // (3)开始时间已被选择/(4)结束时间已被选择
                    const originalTime = startTimeResult.value || endTimeResult.value;
                    if (originalTime > selectValue) {
                        startTimeResult.value = selectValue;
                        endTimeResult.value = originalTime;
                    } else {
                        startTimeResult.value = originalTime;
                        endTimeResult.value = selectValue;
                    }
                }
                emit('change', {startTime: startTimeResult.value, endTime: endTimeResult.value}, selectValue);
            }
        }
        // 事件 - 年份切换
        const handleYearChange = (type: string) => {
            if (type === 'minus' && selectedYear.value > 1900) {
                selectedYear.value -= 1;
            }
            if (type === 'add' && selectedYear.value < 2050) {
                selectedYear.value += 1;
            }
        }
        // 事件 - 月份切换
        const handleMonthChange = (type: string) => {
            if (type === 'minus' && selectedMonth.value > 1) {
                selectedMonth.value -= 1;
            }
            if (type === 'add' && selectedMonth.value < 12) {
                selectedMonth.value += 1;
            }
        }

        // 事件 - 单元格鼠标移入事件
        const handleDayMouseenter = (day: string) => {
            const {startTime, endTime} = props.selectResult || {};
            if (!props.isRange || (startTime && endTime)) return;

            if (day) {
                let hoverLastValue = dayjs(`${selectedYear.value}.${selectedMonth.value}.${day}`).format('YYYY.MM.DD');
                emit('handleMouseenter', hoverLastValue)
            }
        }

        /*事件 - 结束*/

        const renderUI = () => {
            // 年下拉框插槽内容
            const yearSelectSlot = {
                trigger: (scope: any) => {
                    return (
                        <div
                            ref='yearSelect'
                            class='year__select'
                        >
                            {scope.list.map((o: any) => {
                                return (<span
                                    key={o.id}
                                    class="select-item"
                                >{o.name}</span>)
                            })}
                        </div>
                    )
                }
            }

            // 月下拉插槽内容
            const monthSelectSlot = {
                trigger: (scope: any) => {
                    return (
                        <div
                            ref='monthSelect'
                            class='month__select'
                        >
                            {scope.list.map((o: any) => {
                                return (<span
                                    key={o.id}
                                    class="select-item"
                                >{o.name}</span>)
                            })}
                        </div>
                    )
                }
            }


            // UI - 下版内容
            const contentUI = (
                <div class='m-date-panel__content'>
                    <div class={['m-date-panel__content_header date']}>
                        {/*切换年*/}
                        <div class='year'>
                            <IconMeriComponentArrowLeft
                                color='#8B949E'
                                hoverColor='#246FE5'
                                onClick={() => {
                                    handleYearChange('minus')
                                }}
                            />
                            <MSelect
                                menuSize="min"
                                v-slots={yearSelectSlot}
                                v-model={selectedYear.value}
                                options={years.value}
                            />
                            <IconMeriComponentArrowRight
                                color='#8B949E'
                                hoverColor='#246FE5'
                                onClick={() => {
                                    handleYearChange('add')
                                }}
                            />
                        </div>

                        {/*切换月*/}
                        <div class='month'>
                            <IconMeriComponentArrowLeft
                                color='#8B949E'
                                hoverColor='#246FE5'
                                onClick={() => {
                                    handleMonthChange('minus')
                                }}
                            />
                            <MSelect
                                menuSize="min"
                                v-slots={monthSelectSlot}
                                v-model={selectedMonth.value}
                                options={months.value}
                            />
                            <IconMeriComponentArrowRight
                                color='#8B949E'
                                hoverColor='#246FE5'
                                onClick={() => {
                                    handleMonthChange('add')
                                }}
                            />
                        </div>

                    </div>
                    <div class='m-date-panel__content_body'>
                        <table>
                            {weeks.map(o => (<th>{o}</th>))}
                            {
                                rows.value.map(o => {
                                    return (
                                        <tr>
                                            {o.map(tdItem => (<td
                                                class={helpGetIsRange(
                                                    tdItem ? `${selectedYear.value}.${selectedMonth.value}.${tdItem}` : "",
                                                    props.selectResult,
                                                    props.hoverLastValue,
                                                    props.rangeType,
                                                    'YYYY.MM.DD'
                                                ) && 'range'}
                                            >
                                                <div
                                                    class={['date-node',
                                                        helpGetIsToday(tdItem) && 'today',
                                                        helpGetIsCurrent(tdItem) && 'current'
                                                    ]}
                                                    onClick={(event: Event) => {
                                                        handleDayClick(tdItem, event)
                                                    }}
                                                    onMouseenter={() => {
                                                        handleDayMouseenter(tdItem)
                                                    }}
                                                >
                                                    {tdItem}
                                                    {helpGetIsToday(tdItem) && <span class='date-node__dot'></span>}
                                                </div>
                                            </td>))}
                                        </tr>
                                    )
                                })
                            }
                        </table>
                    </div>
                    <div class='m-date-picker__content_footer'></div>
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