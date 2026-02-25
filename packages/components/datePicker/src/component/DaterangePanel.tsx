// @ts-nocheck
/*
 * @Description: 日期选择器
 */
import dayjs from './compatibleDayjs';
import _, { at } from "lodash";
import { defineComponent, h, PropType, computed, ref, watch } from 'vue';
import MButton from '../../../button';
import DateTypePanel from "./DateTypePanel";
import MonthTypePanel from "./MonthTypePanel";
import YearTypePanel from "./YearTypePanel";
import TimePickerPanel from '../../../timepicker/src/TimePickerPanel'
import { typeList, IRangeSelectTime } from "../DatePickerProps";
import { helpGetTimeFormat } from './dateTool';

const DaterangePanel = defineComponent({
    name: "DaterangePanel",
    props: {
        // 日期范围类型
        type: {
            type: String,
            default: 'date'
        },
        isRange: {
            type: Boolean,
            default: true
        },
        toggleRange:{
            type: Boolean,
            default: false
        }
    },
    emits: ['change', 'cancle', 'rangeSelected', 'rangeChange'],
    components: {
        MButton,
        DateTypePanel,
        MonthTypePanel,
        YearTypePanel,
        TimePickerPanel
    },
    setup(props, { slots, attrs, emit }) {
        // 选中类型：1. 全部在开始面板；2. 全部在结束面板；3. 一个在开始面板、一个在结束面板
        let firstPanel = ref({ startTime: '', endTime: '' });
        let secondPanel = ref({ startTime: '', endTime: '' });
        // 第一个面板上显示的数据（用于判断当前选中日期在另一个面板中是否存在）
        let firstPanelShow = ref({ startTime: '', endTime: '' });
        // 第二个面板上显示的数据
        let secondPanelShow = ref({ startTime: '', endTime: '' });
        // 鼠标hover的最后一个时间点
        let hoverLastValue = ref('');
        // 天 + 时间点 - 范围 - 是否显示选择时间
        let isShowTimePicker = ref(false);
        // 天 + 时间点 - 范围 - 绑定的时间
        // let timeValue = ref('');
        // 天 + 时间点 - 范围 - 第一个看板绑定的时间
        let firstTimeValue = ref('');
        // 天 + 时间点 - 范围 - 第二个看板绑定的时间
        let secondTimeValue = ref('');
        // 最新点击的面板类型
        let lastClickPanelType = ref(attrs.inputValueType)

        /*计算属性 - start*/
        // 最终的选中结果
        const selectResult = computed(() => {
            const fStart = firstPanel.value.startTime;
            const fEnd = firstPanel.value.endTime;
            const sStart = secondPanel.value.startTime;
            const sEnd = secondPanel.value.endTime;
            const resultList = [fStart, fEnd, sStart, sEnd].filter(o => o && o.length);
            const startTime = resultList.length ? resultList[0] : '';
            const endTime = resultList.length > 1 ? resultList[1] : '';

            return {
                startTime: startTime && attrs.yearSelectHide && !startTime.includes('2024.') ? `2024.${startTime}` : startTime,
                endTime: endTime && attrs.yearSelectHide && !endTime.includes('2024.') ? `2024.${endTime}` : endTime,
                // 开始、结束时间都已被选中时， "allFirst"：选中项都在第一个面板；'allSecond'：选中项都在第二个面板
                type: (startTime && endTime) ? (fStart && fEnd ? 'allFirst' : (sStart && sEnd ? 'allSecond' : '')) : '',
            }
        })

        // 日期范围类型
        const dateType = computed(() => {
            let type = '';
            switch (props.type) {
                case typeList.DATERANGE:
                    type = typeList.DATE;
                    break;
                case typeList.DATETIMERANGE:
                    type = isShowTimePicker.value ? 'timepicker' : typeList.DATE;
                    break;
                case typeList.MONTHRANGE:
                    type = typeList.MONTH;
                    break;
                case typeList.YEARRANGE:
                    type = typeList.YEAR;
                    break;
                case typeList.WEEKRANGE:
                    type = typeList.DATE;
                    break;
                default:
                    return;
            }
            const dateType = {
                [typeList.DATE]: DateTypePanel,
                [typeList.YEAR]: YearTypePanel,
                [typeList.MONTH]: MonthTypePanel,
                timepicker: TimePickerPanel,
            }
            return dateType[type];
        })

        // 点击确定后的结果
        const confirmResult = computed(() => {
            const { startTime, endTime } = selectResult.value;
            let startResult = startTime;
            let endResult = endTime;
            if (startTime || endTime) {
                // 时间点拼接
                if (props.type === typeList.DATETIMERANGE) {
                    let start = startTime;
                    let end = endTime;
                    let { formatResult, completion } = helpGetTimeFormat(attrs.timePicker.format);
                    // 是否选择了时间点
                    // if (timeValue.value && timeValue.value.split('-').length > 1) {
                    //     let st = timeValue.value.split('-')[0];
                    //     let et = timeValue.value.split('-')[1];
                    //     // 手动补全原因：dayjs解析 'YYY.MM.DD HH'格式的字符串时报错，手动转化为YYYY.MM.DD HH:mm:ss的形式
                    //     start = `${startTime} ${st}${completion}`;
                    //     end = `${endTime} ${et}${completion}`;
                    // }

                    //1. 手动选择的时间点
                    if (firstTimeValue.value && secondTimeValue.value) {
                        // 手动补全原因：dayjs解析 'YYY.MM.DD HH'格式的字符串时报错，手动转化为YYYY.MM.DD HH:mm:ss的形式
                        endTime && (start = `${startTime} ${firstTimeValue.value}${completion}`);
                        endTime && (end = `${endTime} ${secondTimeValue.value}${completion}`);
                    } else {
                        // 2. 只选择了日期，需要默认赋值开始、结束时间点
                        // 2.1 无scope,开始时间默认选中00:00:00;结束时间默认选中23:59:59
                        // 2.2 有scope，需要根据scope动态赋值
                        const { firstScopeTime, secondScopeTime } = scopeData.value
                        const startScopeTimeArr = firstScopeTime ? firstScopeTime.split('-') : []
                        const endScopeTimeArr = secondScopeTime ? secondScopeTime.split('-') : []
                        let startScopeTime = `${startScopeTimeArr.length ? `${startScopeTimeArr[0]}${completion}` : '00:00:00'}`
                        let endScopeTime = `${endScopeTimeArr.length > 1 ? `${endScopeTimeArr[1]}${completion}` : '23:59:59'}`

                        // 处理 timePicker有stepH, stepM, stepS设置的情况 -- start
                        const startScopeTimeList = startScopeTime.split(':')
                        const endScopeTimeList = endScopeTime.split(':')
                        let sH = startScopeTimeList?.length ? parseInt(startScopeTimeList[0]) : 0
                        let sM = startScopeTimeList?.length > 1 ? parseInt(startScopeTimeList[1]) : 0
                        let sS = startScopeTimeList?.length > 2 ? parseInt(startScopeTimeList[2]) : 0

                        let eH = endScopeTimeList?.length ? parseInt(endScopeTimeList[0]) : 23
                        let eM = endScopeTimeList?.length > 1 ? parseInt(endScopeTimeList[1]) : 59
                        let eS = endScopeTimeList?.length > 2 ? parseInt(endScopeTimeList[2]) : 59

                        const { stepH, stepM, stepS } = attrs.timePicker

                        if (stepH && stepH > 1) {
                            sH = Math.floor(sH / stepH) * stepH
                            eH = Math.floor(eH / stepH) * stepH
                        }

                        if (stepM && stepM > 1) {
                            sM = Math.floor(sM / stepM) * stepM
                            eM = Math.floor(eM / stepM) * stepM
                        }

                        if (stepS && stepS > 1) {
                            sS = Math.floor(sS / stepH) * stepH
                            eS = Math.floor(eS / stepH) * stepH
                        }

                        startScopeTime = `${sH < 10 ? `0${sH}` : sH}:${sM < 10 ? `0${sM}` : sM}:${sS < 10 ? `0${sS}` : sS}`
                        endScopeTime = `${eH < 10 ? `0${eH}` : eH}:${eM < 10 ? `0${eM}` : eM}:${eS < 10 ? `0${eS}` : eS}`
                        // 处理 timePicker有stepH, stepM, stepS设置的情况 -- end


                        startTime && (start = `${startTime} ${startScopeTime}`);
                        endTime && (end = `${endTime} ${endScopeTime}`);
                        firstTimeValue.value = startScopeTime;
                        secondTimeValue.value = endScopeTime;
                    }

                    formatResult = `YYYY.MM.DD ${formatResult}`;
                    startResult = start ? dayjs(start).format(formatResult) : ''
                    endResult = end ? dayjs(end).format(formatResult) : ''
                }
            }
            return {
                startTime: startResult && attrs.yearSelectHide && !startResult.includes('2024.') ? `2024.${dayjs(startResult).format(attrs.format || 'MM.DD')}` : startResult,
                endTime: endResult && attrs.yearSelectHide && !endResult.includes('2024.') ? `2024.${dayjs(endResult).format(attrs.format || 'MM.DD')}` : endResult,
            }
        })
        /*计算属性 - end*/

        // 设置默认选中项
        const modelValue = (attrs.modelValue || '') as string;
        const timeList = modelValue.split('-');
        let startTime = timeList.length ? timeList[0] : '';
        let endTime = timeList.length > 1 ? timeList[1] : '';

        attrs.yearSelectHide && startTime && !startTime.includes('2024.') && (startTime = `2024.${startTime}`)
        attrs.yearSelectHide && endTime && !endTime.includes('2024.') && (endTime = `2024.${endTime}`)

        // if (dayjs(startTime).isValid() && dayjs(endTime).isValid()) {

        if (props.type === typeList.DATETIMERANGE) {
            // 3. 天 + 时间点
            const sList = startTime.split(' ');
            const eList = endTime.split(' ');
            const sd = sList.length ? sList[0] : '';
            const st = sList.length > 1 ? sList[1] : '';
            const ed = eList.length ? eList[0] : '';
            const et = eList.length > 1 ? eList[1] : '';
            const startMonth = dayjs(sd).format('YYYY.MM');
            const endMonth = dayjs(ed).format('YYYY.MM');

            // st && et && (timeValue.value = `${st}-${et}`);
            if (st && et) {
                firstTimeValue.value = st;
                secondTimeValue.value = et;
            }
            if (startMonth === endMonth) {
                firstPanel.value = { startTime: sd, endTime: ed }
            } else {
                firstPanel.value = { startTime: sd, endTime: '' };
                secondPanel.value = { startTime: ed, endTime: '' };
            }
        } else {
            if (!dayjs(startTime).isValid() && dayjs(endTime).isValid()) return;
            let start = '';
            let end = '';
            // 1. 年
            if (props.type === typeList.YEARRANGE) {
                start = _.floor(parseInt(startTime), -1).toString();
                end = _.floor(parseInt(endTime), -1).toString();
            } else {
                // 2. 日、月
                let formatType = 'YYYY.MM';
                props.type === typeList.MONTHRANGE && (formatType = 'YYYY');
                start = dayjs(startTime).format(formatType);
                end = dayjs(endTime).format(formatType);
            }
            // 1. 选中项在同一个看板上：年、月相同
            if (start === end) {
                firstPanel.value = { startTime, endTime }
            } else {
                // 2. 选中项在两个不同的看板上，年月不同
                firstPanel.value = { startTime, endTime: '' };
                secondPanel.value = { startTime: endTime, endTime: '' };
            }
        }
        // }


        // 帮助方法 - 开始时间、结束时间选中数量
        const helpGetSelectCount = (count: number) => {
            const resultList = [firstPanel.value.startTime, firstPanel.value.endTime, secondPanel.value.startTime, secondPanel.value.endTime];
            return resultList.filter(o => o && o.length).length === count;
        }

        // 事件 - 第一个看板年、月（年）变更
        const handleFirstPanelShowChange = (newValue) => {
            firstPanelShow.value = newValue;
        }

        // 事件 - 第一个看板(singlePanel=true) - 清空
        const handleClear = () => {
            firstPanel.value = { startTime: '', endTime: '' };
            // 1.3 重置hover值
            hoverLastValue.value = '';
            // 触发父组件看板日期选中
            emit('rangeSelected', confirmResult.value)
        }

        // 事件 - 第二个看板年、月（年）变更
        const handleSecondPanelShowChange = (newValue) => {
            secondPanelShow.value = newValue;
        }

        // 事件 - 第一个面板选中
        const handleFirstPanelChange = (value: object, selectValue: string, type: string, panelType: string) => {
            // 当前选中的是第一个看板上的下个月数据，需要触发第二个面板的选中
            // 1. 下一个面板上包含当前点击日期；2. 下个面板上不包含当前点击日期（日：月份相邻；年：年份范围相邻）
            const { startTime, endTime } = secondPanelShow.value;
            const isBetween = endTime && !(dayjs(selectValue).isAfter(dayjs(endTime)) || startTime && dayjs(selectValue).isBefore(dayjs(startTime)));
            if (type && isBetween) {
                handleSecondPanelChange(value, selectValue, type)
                return;
            }
            // 1. 开始、结束时间都已选中，需要重置开始时间
            if (helpGetSelectCount(2)) {
                // 1.1 清空第二个面板选中项
                secondPanel.value = { startTime: '', endTime: '' };
                // 1.2 给第一个面板赋开始时间
                firstPanel.value = { startTime: selectValue, endTime: '' };
                // 1.3 重置hover值
                hoverLastValue.value = '';

                if (panelType === 'weekrange') {
                    firstPanel.value = { startTime: value.startTime, endTime: '' };
                }

            } else {
                // 2. 只有一个被选中或者都未选中
                const { startTime } = firstPanel.value;
                //    2.1 通过第二个面板触发第一个面板的选中：
                //        2.1.1 当前选中的开始时间在第一个面板上：当前选中值赋给第一个看板的endTime
                //        2.1.2 当前选中的开始时间在第二个面板上：当前选中值赋给第一个看板的startTime
                if (panelType === 'weekrange') {
                    firstPanel.value = value as IRangeSelectTime;
                } else if (type) {
                    startTime ? firstPanel.value.endTime = selectValue : firstPanel.value.startTime = selectValue;
                } else {
                    // 2.2 常规触发第一个面板的选中，直接给第一个看板的开始、结束时间赋值
                    firstPanel.value = value as IRangeSelectTime;
                }
            }
            // 日期选中变更时初始化选中时间
            firstTimeValue.value = ''
            secondTimeValue.value = ''
            // 更改最后点击的看板类型
            lastClickPanelType.value = panelType
            // 触发父组件看板日期选中
            emit('rangeSelected', confirmResult.value)
        }
        // 事件 - 第二个面板选中
        const handleSecondPanelChange = (value: object, selectValue: string, type: string, panelType: string) => {

            // 当前选中第二个面板上的上个月数据，需要触发第一个面板的选中
            // 1. 上一个面板上包含当前点击日期；2. 上个面板上不包含当前点击日期（日：月份相邻；年：年份范围相邻）
            const { startTime, endTime } = firstPanelShow.value;
            const isBetween = endTime && !(dayjs(selectValue).isAfter(dayjs(endTime)) || startTime && dayjs(selectValue).isBefore(dayjs(startTime)));
            if (type && isBetween) {
                handleFirstPanelChange(value, selectValue, type)
                return;
            }

            // 1. 开始、结束时间都已选中，需要重置选中时间
            if (helpGetSelectCount(2)) {
                // 1.1 清空第一个面板选中项
                firstPanel.value = { startTime: '', endTime: '' };
                // 1.2 给第二个面板赋开始时间
                secondPanel.value = { startTime: selectValue, endTime: '' };
                // 重置hover值
                hoverLastValue.value = '';
            } else {
                // 2. 开始时间已选中，设置结束时间/开始、结束时间都未选中
                const { startTime } = secondPanel.value;
                // 2.1 通过第一个面板触发的第二个面板的选中：
                //     2.1.1 当前选中的开始时间属于第二个面板，需要将原有的startTime赋值给endTime，startTime重新赋值为当前选中时间
                //     2.1.2 当前选中的开始时间属于第一个面板，需要给第二看板的开始时间赋值
                if (type) {

                    // 8.13 点击第一个面板选择下月的数据 （This matter is too deeply related, I really dare not move）
                    if (props.type === 'weekrange') {
                        secondPanel.value = { startTime: value.startTime, endTime: value.endTime }
                    } else {
                        startTime ?
                            (secondPanel.value = dayjs(startTime).isAfter(selectValue) ? { startTime: selectValue, endTime: startTime } : { startTime:startTime, endTime: selectValue }) :
                            secondPanel.value = { startTime: selectValue, endTime: '' };
                    }
                } else {
                    // 2.2 正常触发第二个面板的选中，直接赋当前的开始、结束时间
                    secondPanel.value = value as IRangeSelectTime;
                }
            }
            // 日期选中变更时初始化选中时间
            firstTimeValue.value = ''
            secondTimeValue.value = ''
            // 更改最后点击的看板类型
            lastClickPanelType.value = panelType
            // 触发父组件看板日期选中
            emit('rangeSelected', confirmResult.value)
        }

        // 事件 - 时间mouseenter
        const handleMouseenter = (value: string) => {
            hoverLastValue.value = value;
        }

        // 事件 - 确定
        const handleConfim = (event: Event) => {
            const { startTime, endTime } = confirmResult.value
            const emitResult = startTime > endTime ? `${endTime}-${startTime}` : `${startTime}-${endTime}`

            if (attrs.beforeConfirmClick && typeof attrs.beforeConfirmClick === 'function') {
                attrs.beforeConfirmClick(emitResult, () => {
                    emit('change', emitResult, event, lastClickPanelType.value);
                })
            } else {
                emit('change', emitResult, event, lastClickPanelType.value);
            }
        }

        // 事件 - 取消
        const handleCancle = () => {
            emit('cancle');
        }

        // 事件 - 选择时间
        const handleTimePickerSwitch = () => {
            const { startTime, endTime } = selectResult.value;
            if (!isShowTimePicker.value && !(startTime && endTime)) return
            isShowTimePicker.value = !isShowTimePicker.value;
        }

        const handleTimePickerChange = (data, type) => {
            if (type === 'start') {
                firstTimeValue.value = data;
            } else {
                secondTimeValue.value = data;
            }
            emit('rangeSelected', confirmResult.value)
        }

        // timePicker组件scope
        let scopeData = computed(() => {
            let startArr = attrs.scopeStart.split(' ');
            let endArr = attrs.scopeEnd.split(' ');
            // 日期开始时间
            let dateStart = startArr.length ? startArr[0] : '';
            // 日期结束时间
            let dateEnd = endArr.length ? endArr[0] : '';
            // 时间点开始时间
            let timeStart = startArr.length > 1 ? startArr[1] : '';
            // 时间点结束时间
            let timeEnd = endArr.length > 1 ? endArr[1] : '';
            let firstScopeTime = '';
            let secondScopeTime = '';
            const { startTime, endTime } = selectResult.value;

            // 日期看板已选择
            // 1. 选中开始时间和scope开始时间相同
            if (startTime && (dateStart === startTime)) {
                firstScopeTime = `${timeStart}-23:59:59`;
            }
            // 2. 选中的结束时间和scope结束时间相同
            if (endTime && (dateEnd === endTime)) {
                secondScopeTime = `00:00:00-${timeEnd}`
            }
            // 3. 选中的开始日期和结束日期相同、选中开始时间和scope开始时间相同
            if (startTime && endTime && (startTime === endTime) && (dateStart === startTime)) {
                firstScopeTime = `${timeStart}-${timeEnd}`;
                secondScopeTime = `${timeStart}-${timeEnd}`;
            }

            return {
                firstScopeTime,
                secondScopeTime
            }
        })


        // 事件 - 手动更改
        const handleSetRangeSelected = ({ startTime, endTime }) => {
            // 帮助 - 设置firstPanel、secondPanel
            const helpSetPanelSelected = (rStart, rEnd) => {
                const helpGetRangeBetween = (selectValue) => {
                    // debugger
                    // 1. 选中项在同一个看板上：年、月相同
                    const firstStart = firstPanelShow.value.startTime
                    const firstEnd = firstPanelShow.value.endTime
                    const firstStartA = firstPanelShow.value.startTimeA
                    const firstEndA = firstPanelShow.value.endTimeA
                    const secondStart = secondPanelShow.value.startTime
                    const secondEnd = secondPanelShow.value.endTime
                    const secondStartA = secondPanelShow.value.startTimeA
                    const secondEndA = secondPanelShow.value.endTimeA

                    const isBetweenFirst = selectValue && !(dayjs(selectValue).isAfter(dayjs(firstEnd)) || firstStart && dayjs(selectValue).isBefore(dayjs(firstStart)));
                    const isBetweenSecond = selectValue && !(dayjs(selectValue).isAfter(dayjs(secondEnd)) || secondStart && dayjs(selectValue).isBefore(dayjs(secondStart)));
                    const isBetweenFirstA = selectValue && !(dayjs(selectValue).isAfter(dayjs(firstEndA)) || firstStartA && dayjs(selectValue).isBefore(dayjs(firstStartA)));
                    const isBetweenSecondA = selectValue && !(dayjs(selectValue).isAfter(dayjs(secondEndA)) || secondStartA && dayjs(selectValue).isBefore(dayjs(secondStartA)));

                    const bResult = { isFirst: false, isSecond: false }
                    bResult.isFirst = isBetweenFirst || (!isBetweenSecond && isBetweenFirstA)
                    bResult.isSecond = isBetweenSecond || (!isBetweenFirst && isBetweenSecondA)

                    return bResult
                }

                firstPanel.value = { startTime: '', endTime: '' }
                secondPanel.value = { startTime: '', endTime: '' }
                const isFirstRstart = helpGetRangeBetween(rStart).isFirst
                const isSecondRstart = helpGetRangeBetween(rStart).isSecond;
                const isFirstRend = helpGetRangeBetween(rEnd).isFirst
                const isSecondRend = helpGetRangeBetween(rEnd).isSecond
                if (rStart && rEnd) {
                    // 1. 开始结束时间在第一个看板上
                    if (isFirstRstart && isFirstRend) {
                        firstPanel.value = { startTime: rStart, endTime: rEnd }
                        return
                    }
                    // 2. 开始结束时间在第二个看板上
                    if (isSecondRstart && isSecondRend) {
                        secondPanel.value = { startTime: rStart, endTime: rEnd }
                        return;
                    }
                    // 3. 开始结束时间在不同看板上
                    // 3.1 开始时间在第一个看板、结束时间在第二个看板
                    if (isFirstRstart && isSecondRend) {
                        firstPanel.value = { startTime: rStart, endTime: '' };
                        secondPanel.value = { startTime: rEnd, endTime: '' };
                        return;
                    }
                    // 3.2 结束时间在第一个看板、开始时间在第二个看板
                    if (isSecondRstart && isFirstRend) {
                        secondPanel.value = { startTime: rStart, endTime: '' };
                        firstPanel.value = { startTime: rEnd, endTime: '' };
                        return;
                    }
                    // 4. 开始时间只有一个在看板上
                    // 4.1 结束时间不在看板上
                    if (!isFirstRend && !isSecondRend) {
                        // 4.1.1 开始时间在第一个看板上
                        if (isFirstRstart) {
                            firstPanel.value.startTime = rStart
                            secondPanel.value.startTime = rEnd
                            // 4.1.2 开始时间在第二个看板上
                        } else if (isSecondRstart) {
                            secondPanel.value = { startTime: rStart, endTime: rEnd };
                        }
                        return;
                    }
                    // 4.2 开始时间不在看板上
                    if (!isFirstRstart && !isSecondRstart) {
                        // 4.2.1 结束时间在第一个看板上
                        if (isFirstRend) {
                            // firstPanel.value.startTime = rEnd
                            // secondPanel.value.startTime = rStart
                            firstPanel.value = { startTime: rStart, endTime: rEnd }
                            // 4.2.2 结束时间在第二个看板上
                        } else if (isSecondRend) {
                            secondPanel.value.startTime = rEnd
                            firstPanel.value.startTime = rStart
                        }
                    }
                } else if (rStart) {
                    isFirstRstart && (firstPanel.value.startTime = rStart)
                    isSecondRstart && (secondPanel.value.startTime = rStart)
                }
            }

            if (props.type === typeList.DATETIMERANGE) {
                // 3. 天 + 时间点
                const sList = startTime.split(' ');
                const eList = endTime.split(' ');
                const sd = sList.length ? sList[0] : '';
                const st = sList.length > 1 ? sList[1] : '';
                const ed = eList.length ? eList[0] : '';
                const et = eList.length > 1 ? eList[1] : '';
                const startMonth = dayjs(sd).format('YYYY.MM');
                const endMonth = dayjs(ed).format('YYYY.MM');

                // st && et && (timeValue.value = `${st}-${et}`);
                if (st && et) {
                    firstTimeValue.value = st;
                    secondTimeValue.value = et;
                }
                helpSetPanelSelected(sd, ed)
            } else {
                if (!dayjs(startTime).isValid() && dayjs(endTime).isValid()) return;
                helpSetPanelSelected(startTime, endTime)
            }

            // 触发父组件看板日期选中
            emit('rangeSelected', confirmResult.value)
        }

        const handleRangeChange = () => {
            emit('rangeChange', !props.isRange);
        }

        const renderUI = () => {
            return (
                <div
                    ref="dateRangePanel"
                    class={[
                        'm-date-range-panel',
                    ]}
                >
                    {isShowTimePicker.value ? (<div class="m-date-range-panel__content">
                        <TimePickerPanel
                            v-model={firstTimeValue.value}
                            {...attrs.timePicker}
                            scopeTime={scopeData.value.firstScopeTime}
                            onChange={(data) => handleTimePickerChange(data, 'start')}
                        />
                        <TimePickerPanel
                            v-model={secondTimeValue.value}
                            {...attrs.timePicker}
                            scopeTime={scopeData.value.secondScopeTime}
                            onChange={(data) => handleTimePickerChange(data, 'end')}
                        />
                    </div>) :
                        (<div class="m-date-range-panel__content">
                            {
                                h(dateType.value, {
                                    key: '1',
                                    rangeType: 'start',
                                    isRange: true,
                                    selectTime: firstPanel.value,
                                    selectResult: selectResult.value,
                                    hoverLastValue: hoverLastValue.value,
                                    otherPanelShow: secondPanelShow.value,
                                    currentPanelShow: firstPanelShow.value,
                                    ...attrs,
                                    panelDefaultDate: attrs.startPanelDefaultDate,
                                    type: props.type,
                                    isRangeItem: props.isRangeItem,
                                    onChange: handleFirstPanelChange,
                                    onHandleMouseenter: handleMouseenter,
                                    onHandlePanelShowChange: handleFirstPanelShowChange,
                                    onHandleClear: handleClear
                                })
                            }
                            {
                                !attrs.singlePanel && h(dateType.value, {
                                    key: '2',
                                    rangeType: 'end',
                                    isRange: true,
                                    selectTime: secondPanel.value,
                                    selectResult: selectResult.value,
                                    hoverLastValue: hoverLastValue.value,
                                    otherPanelShow: firstPanelShow.value,
                                    currentPanelShow: secondPanelShow.value,
                                    ...attrs,
                                    panelDefaultDate: attrs.endPanelDefaultDate,
                                    type: props.type,
                                    isRangeItem: props.isRangeItem,
                                    onChange: handleSecondPanelChange,
                                    onHandleMouseenter: handleMouseenter,
                                    onHandlePanelShowChange: handleSecondPanelShowChange
                                })
                            }
                        </div>)
                    }
                    <div class="m-date-range-panel__operate">
                        {typeList.DATETIMERANGE === props.type &&
                            <m-button
                                type="link"
                                size="medium"
                                class="m-date-range-panel__operate_time"
                                disabled={!isShowTimePicker.value && !(selectResult.value.startTime && selectResult.value.endTime)}
                                onClick={handleTimePickerSwitch}
                            >{!isShowTimePicker.value ? '选择时间' : '选择日期'}</m-button>
                        }
                        {slots?.footerOperate?.()}
                        <div class="m-date-range-panel__operate_btn">
                            {props.toggleRange && <div class="m-date-range-panel__operate_btn_addScope">
                                <MSwitch modelValue={props.isRange ? 'checked' : 'unchecked'} onChange={handleRangeChange} />
                                <span class="m-date-range-panel__operate_btn_addScope_text">添加时间段</span>
                            </div>
                            }
                            <MButton
                                onClick={handleCancle}
                                size="small"
                            >{attrs.cancelBtnText}</MButton>
                            {!(selectResult.value.startTime && selectResult.value.endTime) || (selectResult.value.startTime && selectResult.value.endTime && attrs.showTypeSwitch && lastClickPanelType.value !== attrs.typeResult) ?
                                <m-tips
                                    enterable={false}
                                    content={attrs.disabledTips}
                                    theme="darkTransparent"
                                    placement="top-center"
                                >
                                    <MButton
                                        type="primary"
                                        size="small"
                                        disabled
                                    >{attrs.confirmBtnText}</MButton>
                                </m-tips> :
                                <MButton
                                    type="primary"
                                    size="small"
                                    {...attrs.confirmBtnAttr}
                                    onClick={(event: Event) => {
                                        handleConfim(event)
                                    }}
                                >{attrs.confirmBtnText}</MButton>
                            }
                        </div>
                    </div>
                </div>
            )
        }
        return {
            renderUI,
            selectResult,
            dateType,
            isShowTimePicker,
            handleSetRangeSelected
        }
    },
    render() {
        return this.renderUI();
    }
})
export default DaterangePanel;