/*
 * @Description: 月选择
 */
import {defineComponent, h, PropType, computed, ref} from 'vue';
import {IconMeriComponentArrowLeft, IconMeriComponentArrowRight} from "meri-icon";
import MSelect from "../../../select";
import _ from 'lodash';
import dayjs from "dayjs";

const MonthTypePanel = defineComponent({
    name: "MonthTypePanel",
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
        // 看板选中年份 - 默认选中当前年
        let selectedYear = ref(currentYear);
        // 看板选中月份
        let selectedMonth = ref();
        // 当前选中结果
        let selectedResult = ref();

        // 设置默认选中项
        const modelValue = attrs.modelValue || '';
        const selectTime = dayjs(modelValue as string);
        if (modelValue && selectTime.isValid()) {
            selectedYear.value = selectTime.year();
            selectedMonth.value = selectTime.month() + 1;
            selectedResult.value = selectTime.format('YYYY.MM');
        }

        // 帮助 - 是否是当前月
        const helpIsCurrentMonth = (month: number) => {
            const current = dayjs(`${currentYear}.${currentMonth}.01`).format('YYYY.MM');
            const itemDate = dayjs(`${selectedYear.value}.${month}.01`).format('YYYY.MM');
            return current === itemDate;
        }
        // 帮助 - 是否是选中月
        const helpIsSelectMonth = (month: number) => {
            const item = dayjs(`${selectedYear.value}.${month}.01`).format('YYYY.MM');
            return item === selectedResult.value;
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
        // 行数据，12个月
        let rows = computed(() => {
            let list = [];
            for (let i = 1; i <= 12; i++) {
                list.push({
                    id: i,
                    name: `${i}月`
                })
            }
            return _.chunk(list, 3);
        })
        /*计算属性 - end*/

        /*事件 - 开始*/
        // 事件 - 年份切换
        const handleYearChange = (type: string) => {
            if (type === 'minus' && selectedYear.value > 1900) {
                selectedYear.value -= 1;
            }
            if (type === 'add' && selectedYear.value < 2049) {
                selectedYear.value += 1;
            }
        }
        // 事件 - 月点击
        const handleMonthClick = (value: number) => {
            const result = dayjs(`${selectedYear.value}.${value}.01`).format('YYYY.MM');
            selectedMonth.value = value;
            selectedResult.value = result
            emit('change', result);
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

            // UI - 下版内容
            const contentUI = (
                <div class='m-date-panel__content'>
                    <div class={['m-date-panel__content_header']}>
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
                    </div>
                    <div class='m-date-panel__content_body'>
                        <table>
                            {
                                rows.value.map(o => {
                                    return (
                                        <tr>
                                            {o.map(tdItem => (<td>
                                                <div
                                                    class={['year-node',
                                                        helpIsCurrentMonth(tdItem.id) && 'today',
                                                        helpIsSelectMonth(tdItem.id) && 'current'
                                                    ]}
                                                    onClick={() => {
                                                        handleMonthClick(tdItem.id)
                                                    }}
                                                >
                                                    <span>{tdItem.name}</span>
                                                    {helpIsCurrentMonth(tdItem.id) &&
                                                    <span class='year-node__dot'></span>}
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
                        'm-year-panel',
                    ]}
                >
                    {contentUI}
                </div>
            )
        }
        return {
            renderUI,
            selectedYear,
            rows,
        }
    },
    render() {
        return this.renderUI();
    }
})
export default MonthTypePanel;