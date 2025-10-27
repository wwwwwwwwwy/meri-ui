import dayjs from './compatibleDayjs';
import _ from "lodash";
import {IRangeSelectTime} from '../DatePickerProps'


// 帮助 - 当前是否在区间内
export const helpGetIsRange = (value: string, selectResult: object, hoverLastValue: string, rangeType: string, formatType: string, otherPanalShow: IRangeSelectTime = {
    startTime: '',
    endTime: ''
}, currentPanelShow: IRangeSelectTime = {
    startTime: '',
    endTime: ''
},weekHoverNumber:number,dateType:string) => {
    const selectedValue = dayjs(value).format(formatType);
    const {startTime = '', endTime = '', type = ''} = selectResult as IRangeSelectTime;
    const currentSelect = startTime || endTime;
    const otherStartTime = otherPanalShow.startTime;
    const otherEndTime = otherPanalShow.endTime;
    let isBetween = formatType !== 'YYYY.MM' && !((otherEndTime && dayjs(selectedValue).isAfter(dayjs(otherEndTime))) || (otherStartTime && dayjs(selectedValue).isBefore(dayjs(otherStartTime))));

    // 选择范围、开始看板和结束看板显示的日期相同
    (otherPanalShow.startTime && otherPanalShow.endTime && otherPanalShow.startTime === currentPanelShow.startTime && otherPanalShow.endTime === currentPanelShow.endTime) && (isBetween = false)

    if (!currentSelect // 1. 开始、结束时间都未选中
        || (!hoverLastValue && startTime && !endTime)// 2. 只选中了开始时间，还未hover到任何节点
        || isBetween // 3. 当前值在另一个看板上，hover效果作用到另一个看板
    )
        return false;

    let startValue = startTime;
    let endValue = endTime;

    // 开始时间、结束时间都已选中
    if (startTime && endTime) {
        if (startTime > endTime) {
            startValue = endTime;
            endValue = startTime;
        }
        // 该判断用于解决：当选中项都在同一个面板时，两个面板都显示标识颜色的问题
        if (!type || (rangeType === 'start' && type === 'allFirst') || (rangeType === 'end' && type === 'allSecond')) {
            return selectedValue >= startValue && selectedValue <= endValue;
        }
        return false;
    }

    // 1. 开始时间 > 结束时间

    // 仅仅选择了一个时间，hover时需更改背景色
    const isWeekRangeHover = dateType === 'weekrange' && dayjs(selectedValue).isoWeek() === weekHoverNumber
    if (hoverLastValue <= currentSelect) {
        return selectedValue >= hoverLastValue && selectedValue <= currentSelect || isWeekRangeHover;
    } else {
        return selectedValue >= currentSelect && selectedValue <= hoverLastValue || isWeekRangeHover;
    }
}

/**
 * 帮助 - 点击时获取选中结果
 * @param startTimeResult 已经选中的开始时间
 * @param endTimeResult 已经选中的结束时间
 * @param selectValue 当前选中的时间
 * @returns 
 */
export const helpGetRangeSelectResult = (startTimeResult: string, endTimeResult: string, selectValue: string) => {
    let startTime = startTimeResult;
    let endTime = endTimeResult;
    // 2. 时间区间
    if (!startTimeResult && !endTimeResult) {// (1)开始时间、结束时间都未选择
        startTime = selectValue;
    } else if (startTimeResult && endTimeResult) {// (2)开始时间、结束时间都已被选择
        // 替换结束时间
        if (endTimeResult <= selectValue) {
            endTime = selectValue;
        } else {
            // 替换开始时间
            startTime = selectValue;
        }
    } else {
        // (3)开始时间已被选择/(4)结束时间已被选择
        const originalTime = startTimeResult || endTimeResult;
        if (originalTime > selectValue) {
            startTime = selectValue;
            endTime = originalTime;
        } else {
            startTime = originalTime;
            endTime = selectValue;
        }
    }
    return {startTime, endTime};
}

// 帮助 - 获取默认选中项
export const helpGetDefaultValue = (modelValue: string, isRange: boolean, selectTime: object, selectResultStartTime: string, formatType: string) => {
    let selectedYear = '';
    let selectedMonth = '';
    let selectedDate = '';
    let selectedResult = '';
    let startTimeResult = '';
    let endTimeResult = '';
    if (!isRange) {
        // 1. 单选
        const selectModelValue = dayjs(modelValue as string);
        if (modelValue && selectModelValue.isValid()) {
            selectedResult = selectModelValue.format(formatType);
            selectedYear = selectModelValue.year().toString();
            formatType !== 'YYYY' && (selectedMonth = (selectModelValue.month() + 1).toString());
            formatType === 'YYYY.MM.DD' && (selectedDate = (selectModelValue.date()).toString());
        }
    } else {
        // 2. 范围
        const {startTime, endTime} = selectTime as IRangeSelectTime;

        //1. 开始时间在当前面板上
        if (startTime) {
            startTimeResult = startTime;
            selectedYear = dayjs(startTime).year().toString();
            formatType === 'YYYY.MM.DD' && (selectedMonth = (dayjs(startTime).month() + 1).toString());
        }

        //2. 结束时间都在当前面板上
        if (startTime && endTime) {
            endTimeResult = endTime;
        }

        //3. 开始、结束时间都未在当前面板上，但有选中项，默认选中第一个面板选中的下一个月
        if (!(startTime || endTime) && selectResultStartTime) {
            switch (formatType) {
                case 'YYYY':
                    selectedYear = (_.floor(parseInt(selectResultStartTime), -1) + 10).toString();
                    break
                case 'YYYY.MM':
                    // 选中当前选中年份的第二年
                    selectedYear = (dayjs(selectResultStartTime).year() + 1).toString();
                    break
                case 'YYYY.MM.DD':
                    selectedYear = dayjs(selectResultStartTime).year().toString();
                    // 选中当前选中月份的下一个月
                    selectedMonth = (dayjs(selectResultStartTime).month() + 2).toString()
                    // 当前为12月份，需要选中下年的一月份
                    if (dayjs(selectResultStartTime).month() + 2 > 12) {
                        selectedYear = (dayjs(selectResultStartTime).year() + 1).toString()
                        selectedMonth = '1'
                    }
                    break
            }
        }
    }

    return {
        year: selectedYear,
        month: selectedMonth,
        date: selectedDate,
        singleResult: selectedResult,
        start: startTimeResult,
        end: endTimeResult,
    }
}

// 帮助 - 范围获取开始、结束时间className（用于添加选中背景色圆角）
export const helpGetTdCurrentClassName = (isRange: boolean, selectResult: IRangeSelectTime, selectValue: string) => {
    if (!isRange) return '';
    const {startTime = '', endTime = ''} = selectResult;
    let startValue = startTime;
    let endValue = endTime;
    if (startTime && endTime && startTime > endTime) {
        endValue = startTime;
        startValue = endTime;
    }
    if (startValue === selectValue) return 'current-start';
    if (endValue === selectValue) return 'current-end';
    return '';
}

// 帮助 - 获取时间点dayjs格式
export const helpGetTimeFormat = (timeFormat: string) => {
    let formatResult = '';
    let completion = '';
    switch (timeFormat) {
        case 'hms':
            formatResult = 'HH:mm:ss';
            break;
        case 'hm':
            formatResult = 'HH:mm';
            completion = ':00';
            break;
        case 'h':
            formatResult = 'HH';
            completion = ':00:00';
        default:
            break;
    }
    return {formatResult, completion};
}