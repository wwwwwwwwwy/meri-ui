/*
 * @Description: 年选择
 */
import _ from 'lodash';
import {defineComponent, h, PropType, computed, ref, watch} from 'vue';
import {IconMeriComponentArrowLeft, IconMeriComponentArrowRight} from "meri-icon";
import MSelect from "../../../select";
import {helpGetDefaultValue, helpGetIsRange, helpGetRangeSelectResult, helpGetTdCurrentClassName} from './dateTool';
import {DaterangePanelProps} from './DaterangePanelProps'
import dayjs from "./compatibleDayjs";

const YearTypePanel = defineComponent({
    name: "YearTypePanel",
    props: DaterangePanelProps,
    emits: ['change', 'handleMouseenter', 'handlePanelShowChange'],
    components: {
        IconMeriComponentArrowLeft,
        IconMeriComponentArrowRight,
        MSelect
    },
    setup(props, {slots, attrs, emit}) {
        // 当前年
        const currentYear = new Date().getFullYear();
        let lastNumber = parseInt([...(currentYear.toString())].pop() as string);
        // 顶部选中的年份 - 默认选中当前年
        let bannerSelectedYear = ref(currentYear);
        // 当前选中结果
        let selectedResult = ref();
        // 区间 - 开始时间选中结果
        const startTimeResult = ref('');
        // 区间 - 结束时间选中结果
        const endTimeResult = ref('');

        // 范围 - 结束日期年、月下拉框选中项
        if (props.isRange && props.rangeType === 'end') {
            bannerSelectedYear.value = bannerSelectedYear.value + 10;
        }

        if (attrs.type === attrs.inputValueType) {
            // 设置默认选中项
            let {
                year,
                singleResult,
                start,
                end,
            } = helpGetDefaultValue(attrs.modelValue as string, props.isRange, props.selectTime, props.selectResult.startTime, 'YYYY');

            if (props.isRange) {
                startTimeResult.value = start;
                endTimeResult.value = end;
            } else {
                selectedResult.value = singleResult;
            }

            // 设置顶部年份显示 - 由当前选中项决定
            year && (bannerSelectedYear.value = _.floor(parseInt(year), -1) + lastNumber);
        }

        /*计算属性 - start*/
        // 行数据，展示10年，如（2020-2029年）
        let rows = computed(() => {
            let startYear = _.floor(bannerSelectedYear.value, -1);
            let endYear = startYear + 11;
            let list = [];
            // 单独处理需要禁用的年份
            let disabledDate: string[] = []
            if (Array.isArray(attrs.sigleDisabledDate) && attrs.sigleDisabledDate.length) {
                attrs.sigleDisabledDate.forEach(item => {
                    item && dayjs(item).isValid() && disabledDate.push(dayjs(item).format('YYYY'))
                })
            }
            for (let i = startYear; i <= endYear; i++) {
                list.push({
                    id: i.toString(),
                    name: `${i}年`,
                    type: endYear - i < 2 ? 'next' : '', // 是否是下个看板的年份
                    disabled: (!!attrs.scopeStart && i < parseInt(attrs.scopeStart as string)) ||
                        (!!attrs.scopeEnd && i > parseInt(attrs.scopeEnd as string)),
                    singleDisabled: disabledDate.includes(i.toString()),
                    scopeEndDisabled: !!attrs.scopeStart && (parseInt(attrs.scopeStart as string) - 1 === i) || i === 2051,
                    scopeStartDisabled: !!attrs.scopeEnd && (parseInt(attrs.scopeEnd as string) + 1 === i) || i === 1980
                })
            }
            return _.chunk(list, 3);
        })
        // banner顶部显示的文案
        let bannerYearText = computed(() => {
            let startYear = _.floor(bannerSelectedYear.value, -1);
            let endYear = startYear + 9;
            return {
                startYear,
                endYear,
                title: `${startYear}年 - ${endYear}年`,
            };
        })
        // 左右箭头切换禁用
        const switchArrowDisabled = computed(() => {
            let startYear = _.floor(bannerSelectedYear.value, -1);
            let endYear = startYear + 9;
            return {
                leftDisabled: !!attrs.scopeStart && startYear <= parseInt(attrs.scopeStart as string),
                rightDisabled: !!attrs.scopeEnd && endYear >= parseInt(attrs.scopeEnd as string),
            }
        })

        /*计算属性 - end*/

        // 监听开始、结束时间
        watch(() => props.selectTime, (newValue: any, oldValue: any) => {
            if (props.isRange) {
                startTimeResult.value = newValue.startTime;
                endTimeResult.value = newValue.endTime;
            }
        }, {deep: true})

        // 监听绑定值的变化
        watch(() => attrs.modelValue, (newValue: any, oldValue: any) => {
            selectedResult.value = newValue;
        })
        // 监听顶部时间范围切换
        watch(() => bannerYearText.value, (newValue) => {
            const {startYear, endYear} = newValue;
            // 看板上的第一个单元格对象
            const panelFirstItem = rows.value[0][0]
            const panelLastItem = rows.value[3][2]
            emit('handlePanelShowChange', {startTime: startYear.toString(), endTime: endYear.toString(), startTimeA: panelFirstItem.id, endTimeA: panelLastItem.id})
        }, {deep: true, immediate: true})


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

        /*事件 - 开始*/
        // 事件 - 年份切换
        const handleYearChange = (type: string) => {
            let startYear = _.floor(bannerSelectedYear.value, -1);
            let endYear = startYear + 9;
            if (type === 'minus' && startYear > 1900) {
                bannerSelectedYear.value = bannerSelectedYear.value - 10;
            }
            if (type === 'add' && endYear < 2049) {
                bannerSelectedYear.value = bannerSelectedYear.value + 10;
            }
        }
        // 事件 - 年点击
        const handleYearClick = (value: string, disabled: boolean, type: string) => {
            if (disabled) return;
            // 1. 单选
            if (!props.isRange) {
                selectedResult.value = value;
                emit('change', value);
            } else {
                // 2. 时间区间
                const {startTime, endTime} = helpGetRangeSelectResult(startTimeResult.value, endTimeResult.value, value)
                emit('change', {startTime, endTime}, value, type,attrs.type);
            }
        }
        // 事件 - 单元格鼠标移入事件
        const handleNodeMouseenter = (value: string, disabled: boolean) => {
            const {startTime, endTime} = props.selectResult || {};
            if (!props.isRange || (startTime && endTime) || disabled) return;

            if (value) {
                emit('handleMouseenter', value)
            }
        }

        /*事件 - 结束*/

        const renderUI = () => {
            const getSwitchArrowUI = (disabled: any, status: string) => {
                let activeDom = (<div class="arrow-icon-box">
                    {status === 'minus' ? <IconMeriComponentArrowLeft
                        color="#8B949E"
                        onClick={() => {
                            handleYearChange(status)
                        }}
                    /> : <IconMeriComponentArrowRight
                        color="#8B949E"
                        onClick={() => {
                            handleYearChange(status)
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
                let startYear = _.floor(bannerSelectedYear.value, -1);
                let borderYear = (startYear === 1900 && status === 'minus') || (startYear === 2040 && status === 'add')
                let borderDisabledDom = <div class="arrow-icon-box disabled">
                    {status === 'minus' ? <IconMeriComponentArrowLeft color="#e1e5eb"/> :
                        <IconMeriComponentArrowRight color="#e1e5eb"/>}
                </div>
                return disabled ? (attrs.scopeDisabledTipsText ? disabledDom : borderDisabledDom) : (borderYear ? borderDisabledDom : activeDom)
            }

            // UI - 下版内容
            const contentUI = (
                <div class="m-date-panel__content">
                    <div class={['m-date-panel__content_header']}>
                        {/*切换年*/}
                        <div class="year">
                            {getSwitchArrowUI(switchArrowDisabled.value.leftDisabled, 'minus')}
                            <span style="padding:0 4px;">{bannerYearText.value.title}</span>
                            {getSwitchArrowUI(switchArrowDisabled.value.rightDisabled, 'add')}
                        </div>
                    </div>
                    <div class="m-date-panel__content_body">
                        <table>
                            {
                                rows.value.map(o => {
                                    return (
                                        <tr>
                                            {o.map(tdItem => (
                                                <td
                                                    class={[helpGetIsRange(
                                                        tdItem.id,
                                                        props.selectResult,
                                                        props.hoverLastValue,
                                                        props.rangeType,
                                                        'YYYY',
                                                        props.otherPanelShow
                                                    ) && !attrs.otherTypeIgnoreRangeClass ? 'range' : '',
                                                        helpGetTdCurrentClassName(
                                                            props.isRange,
                                                            props.selectResult,
                                                            tdItem.id
                                                        )
                                                    ]}
                                                >
                                                    <div
                                                        class={[
                                                            'year-node',
                                                            tdItem.disabled && !tdItem.singleDisabled && 'node-disabled',
                                                            tdItem.disabled && tdItem.scopeEndDisabled && 'scope-end-disabled',
                                                            tdItem.disabled && tdItem.scopeStartDisabled && 'scope-start-disabled'
                                                        ]}>
                                                        {(tdItem.disabled || tdItem.singleDisabled) && (attrs.sigleDisabledDateTips || attrs.scopeDisabledTipsText) ? (
                                                            <m-popover
                                                                enterable={false}
                                                                show-arrow={false}
                                                                content={attrs.sigleDisabledDateTips || attrs.scopeDisabledTipsText}
                                                                theme="darkTransparent"
                                                            >
                                                            <span
                                                                class={[
                                                                    'year-node__text', 'disabled',
                                                                    (tdItem && tdItem.id === currentYear.toString()) && 'today',
                                                                    (tdItem && helpGetIsCurrent(tdItem.id)) && 'current',
                                                                    tdItem.type && 'other',
                                                                ]}
                                                            >{tdItem.name}</span>
                                                            </m-popover>) : (<span
                                                            class={[
                                                                'year-node__text',
                                                                (tdItem && tdItem.id === currentYear.toString()) && 'today',
                                                                (tdItem && helpGetIsCurrent(tdItem.id)) && 'current',
                                                                tdItem.type && 'other',
                                                                (tdItem.disabled || tdItem.singleDisabled) && 'disabled'
                                                            ]}
                                                            onClick={() => {
                                                                handleYearClick(tdItem.id, tdItem.disabled || tdItem.singleDisabled, tdItem.type)
                                                            }}
                                                            onMouseenter={() => {
                                                                handleNodeMouseenter(tdItem.id, tdItem.disabled)
                                                            }}
                                                        >{tdItem.name}</span>)}
                                                        {tdItem && tdItem.id === currentYear.toString() &&
                                                            <span class="year-node__dot"></span>}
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
                        'm-year-panel',
                    ]}
                >
                    {contentUI}
                </div>
            )
        }
        return {
            renderUI,
        }
    },
    render() {
        return this.renderUI();
    }
})
export default YearTypePanel;