import { default as djs } from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import isoWeeksInYear from 'dayjs/plugin/isoWeeksInYear'
import isoWeek from 'dayjs/plugin/isoWeek'

// 解决safari上兼容性问题
djs.extend(customParseFormat);

djs.extend(isoWeeksInYear)
djs.extend(isoWeek)

/**
 * @param dateStr 时间字串 如：2024.10.01
 * @param format  时间格式化字串 如：YYYY-MM-DD
 * @returns 
 */
function dayjs (dateStr: string = '', format: string = ''): djs.Dayjs {
    let theDateStr: string = dateStr;
    if (!!theDateStr && theDateStr.includes(".") && !format) {
        // 在没有配置format参数情况下， safari浏览器中 dayjs解析 .格式的日期会报错
        theDateStr = theDateStr.replaceAll(".", "-");
    }
    if (!!theDateStr && !!format) {
        return djs(theDateStr, format);
    } else if (!!theDateStr) {
        return djs(theDateStr);
    } else {
        return djs();
    }
}

export default dayjs;