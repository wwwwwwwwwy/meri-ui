/*
 * @Description: 日选择
 */
import {defineComponent, h, PropType, computed, ref} from 'vue';
import {IconMeriComponentArrowLeft, IconMeriComponentArrowRight} from "meri-icon";
import dayjs from 'dayjs';
import _ from 'lodash';

const DateTypePanel = defineComponent({
    name: "DateTypePanel",
    props: [],
    emits: ['change',],
    components: {
        IconMeriComponentArrowLeft,
        IconMeriComponentArrowRight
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
        // 周列表
        const weeks = ['日', '一', '二', '三', '四', '五', '六'];
        // 当前选中月的最后一天
        const monthEndDay = dayjs(`${selectedYear.value}.${selectedMonth.value}`).endOf('month').date();
        // 选中月第一天为周几
        const firstDayWeek = dayjs(`${selectedYear.value}.${selectedMonth.value}.01`).day();

        // 帮助 - 是否是今天
        const helpGetIsToday = (day: string) => {
            const selectedDay = dayjs(`${selectedYear.value}.${selectedMonth.value}.${day}`).format('YYYY.MM.DD');
            return day && (dayjs().format('YYYY.MM.DD')) === selectedDay;
        }


        /*计算属性 - start*/
        // 某一月的日列表
        let rows = computed(() => {
            let list = [];
            for (let i = 0; i < 35; i++) {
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
            // 触发选中事件
            emit('change', selectValue, event);
        }
        /*事件 - 结束*/

        const renderUI = () => {
            // UI - 下版内容
            const contentUI = (
                <div class='m-date-panel__content'>
                    <div class={['m-date-panel__content_header date']}>
                        {/*切换年*/}
                        <div class='year'>
                            <IconMeriComponentArrowLeft
                                color='#8B949E'
                                hoverColor='#246FE5'
                            />
                            <span class='year__text'>{selectedYear.value}年</span>
                            <IconMeriComponentArrowRight
                                color='#8B949E'
                                hoverColor='#246FE5'
                            />
                        </div>
                        {/*切换月*/}
                        <div class='month'>
                            <IconMeriComponentArrowLeft
                                color='#8B949E'
                                hoverColor='#246FE5'
                            />
                            <span class='month__text'>{selectedMonth.value}月</span>
                            <IconMeriComponentArrowRight
                                color='#8B949E'
                                hoverColor='#246FE5'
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
                                                        selectedDate.value && selectedDate.value === tdItem && 'current'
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
            selectedMonth,
        }
    },
    render() {
        return this.renderUI();
    }
})
export default DateTypePanel;