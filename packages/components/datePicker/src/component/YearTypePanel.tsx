/*
 * @Description: 年选择
 */
import {defineComponent, h, PropType, computed, ref, watch} from 'vue';
import {IconMeriComponentArrowLeft, IconMeriComponentArrowRight} from "meri-icon";
import MSelect from "../../../select";
import _ from 'lodash';
import {helpGetIsRange} from './dateTool'

const YearTypePanel = defineComponent({
    name: "YearTypePanel",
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
    setup(props, {slots, attrs, emit}) {
        console.log('porps：', props)
        // 当前年
        const currentYear = new Date().getFullYear();
        // 看板选中年份 - 默认选中当前年
        let selectedYear = ref(currentYear.toString());
        // 当前选中结果
        let selectedResult = ref();
        // 区间 - 开始时间选中结果
        const startTimeResult = ref('');
        // 区间 - 结束时间选中结果
        const endTimeResult = ref('');

        // 范围 - 结束日期年、月下拉框选中项
        if (props.isRange && props.rangeType === 'end') {
            selectedYear.value = (parseInt(selectedYear.value) + 10).toString();
        }

        // 设置默认选中项
        if (!props.isRange) {
            const modelValue = attrs.modelValue || '';
            if (modelValue) {
                selectedYear.value = modelValue;
                selectedResult.value = modelValue;
            }
        } else {
            // 2. 范围
            const {startTime, endTime} = props.selectTime;
            //1. 开始时间在当前面板上
            if (startTime) {
                selectedYear.value = startTime
                startTimeResult.value = startTime;
            }

            //2. 结束时间都在当前面板上
            if (startTime && endTime) {
                endTimeResult.value = endTime;
            }

            //3. 开始、结束时间都未在当前面板上，但有选中项，默认选中第一个面板选中的下个十年
            const startResult = props.selectResult.startTime;
            if (!(startTime || endTime) && startResult) {
                selectedYear.value = (_.floor(parseInt(startResult), -1) + 10).toString();
            }
        }


        /*计算属性 - start*/
        // 年份列表
        let years = computed(() => {
            let list = [];
            for (let i = 1900; i <= 2050; i++) {
                list.push({id: i.toString(), name: `${i}年`});
            }
            return list;
        })
        // 行数据，展示10年，如（2020-2029年）
        let rows = computed(() => {
            let startYear = _.floor(parseInt(selectedYear.value), -1);
            let endYear = startYear + 9;
            let list = [];
            for (let i = startYear; i <= endYear; i++) {
                list.push({
                    id: i.toString(),
                    name: `${i}年`
                })
            }
            return _.chunk(list, 3);
        })
        /*计算属性 - end*/

        // 监听开始、结束时间
        watch(() => props.selectTime, (newValue: any, oldValue: any) => {
            if (props.isRange) {
                startTimeResult.value = newValue.startTime;
                endTimeResult.value = newValue.endTime;
            }
        }, {deep: true})

        // 帮助 - 当前选中项
        let helpGetIsCurrent = (value: string) => {
            // 1. 单选
            if (!props.isRange) {
                return selectedResult.value === value
            } else {
                // 2. 多选
                return props.selectTime.startTime === value || props.selectTime.endTime === value;
            }
        }

        // 帮助 - 当前是否在区间内 (待删除)
        // const helpGetIsRange = (value: string) => {
        //     const {startTime = '', endTime = '', type = ''} = props.selectResult || {};
        //     const currentSelect = startTime || endTime;
        //     const hoverLastValue = props.hoverLastValue || ''
        //
        //     if (!(currentSelect && value) || (!hoverLastValue && startTime && !endTime)) return false;
        //     // 开始时间、结束时间都已选中
        //     if (startTime && endTime) {
        //         // 该判断用于解决：当选中项都在同一个面板时，两个面板都显示标识颜色的问题
        //         if (!type || (props.rangeType === 'start' && type === 'allFirst') || (props.rangeType === 'end' && type === 'allSecond')) {
        //             return value >= startTime && value <= endTime;
        //         }
        //         return false;
        //     }
        //
        //     // 仅仅选择了一个时间，hover时需更改背景色
        //     if (hoverLastValue <= currentSelect) {
        //         return value >= hoverLastValue && value <= currentSelect;
        //     } else {
        //         return value >= currentSelect && value <= hoverLastValue;
        //     }
        // }

        /*事件 - 开始*/
        // 事件 - 年份切换
        const handleYearChange = (type: string) => {
            let startYear = _.floor(parseInt(selectedYear.value), -1);
            let endYear = startYear + 9;
            if (type === 'minus' && startYear > 1900) {
                selectedYear.value = (parseInt(selectedYear.value) - 10).toString();
            }
            if (type === 'add' && endYear < 2049) {
                selectedYear.value = (parseInt(selectedYear.value) + 10).toString();
            }
        }
        // 事件 - 年点击
        const handleYearClick = (value: string) => {
            console.log("年点击：", value);
            // 1. 单选
            if (!props.isRange) {
                selectedResult.value = value;
                emit('change', value);
            } else {
                // 2. 时间区间
                if (!startTimeResult.value && !endTimeResult.value) {// (1)开始时间、结束时间都未选择
                    startTimeResult.value = value;
                } else if (startTimeResult.value && endTimeResult.value) {// (2)开始时间、结束时间都已被选择
                    // 替换结束时间
                    if (endTimeResult.value <= value) {
                        endTimeResult.value = value;
                    } else {
                        // 替换开始时间
                        startTimeResult.value = value;
                    }
                } else {
                    // (3)开始时间已被选择/(4)结束时间已被选择
                    const originalTime = startTimeResult.value || endTimeResult.value;
                    if (originalTime > value) {
                        startTimeResult.value = value;
                        endTimeResult.value = originalTime;
                    } else {
                        startTimeResult.value = originalTime;
                        endTimeResult.value = value;
                    }
                }
                console.log('开始/结束时间：', startTimeResult.value, endTimeResult.value);
                emit('change', {startTime: startTimeResult.value, endTime: endTimeResult.value}, value);
            }
        }
        // 事件 - 单元格鼠标移入事件
        const handleDayMouseenter = (value: string) => {
            const {startTime, endTime} = props.selectResult || {};
            if (!props.isRange || (startTime && endTime)) return;

            if (value) {
                emit('handleMouseenter', value)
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
                                            {o.map(tdItem => (
                                                <td
                                                    class={helpGetIsRange(
                                                        tdItem.id,
                                                        props.selectResult,
                                                        props.hoverLastValue,
                                                        props.rangeType,
                                                        'YYYY') && 'range'}
                                                >
                                                    <div
                                                        class={['year-node',
                                                            (tdItem && tdItem.id === currentYear.toString()) && 'today',
                                                            (tdItem && helpGetIsCurrent(tdItem.id)) && 'current'
                                                        ]}
                                                        onClick={() => {
                                                            handleYearClick(tdItem.id)
                                                        }}
                                                        onMouseenter={() => {
                                                            handleDayMouseenter(tdItem.id)
                                                        }}
                                                    >
                                                        <span>{tdItem.name}</span>
                                                        {tdItem && tdItem.id === currentYear.toString() &&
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
        }
    },
    render() {
        return this.renderUI();
    }
})
export default YearTypePanel;