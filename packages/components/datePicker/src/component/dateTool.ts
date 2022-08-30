import dayjs from "dayjs";

// 帮助 - 当前是否在区间内
export const helpGetIsRange = (value, selectResult, hoverLastValue, rangeType, formatType) => {
    const selectedValue = dayjs(value).format(formatType);
    const {startTime = '', endTime = '', type = ''} = selectResult || {};
    const currentSelect = startTime || endTime;


    if (!(currentSelect && value) || (!hoverLastValue && startTime && !endTime)) return false;


    // 开始时间、结束时间都已选中
    if (startTime && endTime) {
        // 该判断用于解决：当选中项都在同一个面板时，两个面板都显示标识颜色的问题
        if (!type || (rangeType === 'start' && type === 'allFirst') || (rangeType === 'end' && type === 'allSecond')) {
            return selectedValue >= startTime && selectedValue <= endTime;
        }
        return false;
    }

    // 1. 开始时间 > 结束时间

    // 仅仅选择了一个时间，hover时需更改背景色
    if (hoverLastValue <= currentSelect) {
        return selectedValue >= hoverLastValue && selectedValue <= currentSelect;
    } else {
        return selectedValue >= currentSelect && selectedValue <= hoverLastValue;
    }
}