/*
 * @FilePath: index.ts
 * @Author: zhangjiaqi
 * @Date: 2022-08-01 15:07:32
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2022-08-04 16:11:29
 * Copyright: 2022 xxxTech CO.,LTD. All Rights Reserved.
 * @Descripttion: 
 */
import { TimeType } from '../../utils/types'
/**
 * 
 * @param type 时间类型
 * @param range 是否时间段
 * @returns 返回预展示时间初始值
 */
// 单个对象
export type Time = {
    starttime: string;
    endtime: string;
}
const querTo = (fmt: string) => {
    const date = new Date()
    const o = {
        "H+": date.getHours(), //小时
        "m+": date.getMinutes(), //分
        "s+": date.getSeconds(), //秒
    };
    for (var k in o) {
        if (new RegExp("(" + k + ")").test(fmt)) {
            fmt = fmt.replace(
                RegExp.$1,
                RegExp.$1.length == 1 ? o[k] : ("00" + o[k]).substr(("" + o[k]).length)
            );
        }
    }
    return fmt;
};
export const usePreTime = (type: TimeType, range = false, currentTime:boolean): Time => {
    let initTime: any = {};
    switch (type) {
        case 'h':
        case 'm':
        case 's':
            initTime = range ? {
                starttime: currentTime ? querTo('HH') : '00',
                endtime: currentTime ? querTo('HH') : '00',
            } : {
                starttime: currentTime ? querTo('HH') : '00',
                endtime: ''
            }
            break;
        case 'hm':
        case 'ms':
            initTime = range ? {
                starttime: currentTime ? querTo('HH:mm') : '00:00',
                endtime: currentTime ? querTo('HH:mm') : '00:00',
            } : {
                starttime: currentTime ? querTo('HH:mm') : '00:00',
                endtime: ''
            }
            break;
        case 'hms':
            initTime = range ? {
                starttime: currentTime ? querTo('HH:mm:ss') :'00:00:00',
                endtime:  currentTime ? querTo('HH:mm:ss') :'00:00:00',
            } : {
                starttime:  currentTime ? querTo('HH:mm:ss') :'00:00:00',
                endtime: ''
            }
            break;
    }
    return initTime
}
/**
 * 
 * @param start 替换开始
 * @param end 替换结束位置
 * @param pri 替换之前原数据
 * @param togg 要替换的数据
 * @returns 替换之后的数据
 */
export const toggleStr = (start: number, end: number, pri: string, togg: string | number): string => {
    const st = pri.slice(0, start);
    const et = pri.slice(end, pri.length)
    const ct = togg > 9 ? togg : '0' + togg
    return `${st}${ct}${et}`
}
/**
 * 
 * @param start 替换开始
 * @param end 替换结束位置
 * @param pri 替换之前原数据
 * @param togg 要替换的数据
 * @returns 替换之后的数据
 */
export const queryDefaultTime = (start: number, end: number, pri: string): number => {
    const st = pri.slice(start, end);
    return Number(st)
}