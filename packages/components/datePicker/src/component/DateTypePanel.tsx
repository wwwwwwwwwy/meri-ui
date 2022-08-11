/*
 * @Description: 日选择
 */
import {defineComponent, h, PropType, computed, ref} from 'vue';
import {IconMeriComponentArrowLeft, IconMeriComponentArrowRight} from "meri-icon";
import dayjs from 'dayjs';
import _ from 'lodash';
import MSelect from "../../../select";

const DateTypePanel = defineComponent({
    name: "DateTypePanel",
    props: [],
    emits: ['change',],
    components: {
        IconMeriComponentArrowLeft,
        IconMeriComponentArrowRight,
        MSelect
    },
    setup(props, {slots, attrs, emit}) {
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


        // 帮助 - 是否是今天
        const helpGetIsToday = (day: string) => {
            const selectedDay = dayjs(`${selectedYear.value}.${selectedMonth.value}.${day}`).format('YYYY.MM.DD');
            return day && (dayjs().format('YYYY.MM.DD')) === selectedDay;
        }

        // 帮助 - 是否是当前选中天
        const helpGetIsCurrent = (day: string) => {
            const currentDay = dayjs(`${selectedYear.value}.${selectedMonth.value}.${day}`).format('YYYY.MM.DD');
            return day && (selectedResult.value === currentDay);
        }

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

        /*事件 - 开始*/
        // 事件 - 天选中事件
        const handleDayClick = (day: string, event: Event) => {
            console.log("点击：", day);
            selectedDate.value = day;
            const selectValue = dayjs(`${selectedYear.value}.${selectedMonth.value}.${day}`).format('YYYY.MM.DD');
            selectedResult.value = selectValue;
            // 触发选中事件
            emit('change', selectValue, event);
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

        /*事件 - 结束*/

        const renderUI = () => {
            // 年下拉框插槽内容
            const yearSelectSlot = {
                trigger: (scope: any) => {
                    return (
                        <div class='year__select'>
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
                        <div class='month__select'>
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
                            <tr>
                                {weeks.map(o => (<th>{o}</th>))}
                            </tr>
                            {
                                rows.value.map(o => {
                                    return (
                                        <tr>
                                            {o.map(tdItem => (<td>
                                                <div
                                                    class={['date-node',
                                                        helpGetIsToday(tdItem) && 'today',
                                                        helpGetIsCurrent(tdItem) && 'current'
                                                    ]}
                                                    onClick={(event: Event) => {
                                                        handleDayClick(tdItem, event)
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