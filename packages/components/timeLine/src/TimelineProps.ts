/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-24 10:42:27
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-12 15:20:39
 * @Description:
 */
import { PropType } from "vue"

export const timelineProps = {
    // 当前选中的值
    modelValue: {
        type: Number as PropType<number>,
        default: null,
    },
    sort: {
        type: String as PropType<string>,
        default: "default",
    },
    source: {
        type: Array as PropType<Array<[]>>,
        default: [],
    },
    direction: {
        type: String as PropType<string>,
        default: "vertical",
    },
    size: {
        type: String as PropType<string>,
        default: "medium",
    },
    lineType: {
        type: String as PropType<string>,
        default: "solid",
    },
    readonly: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    defaultColor: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    change: {
        type: Function as PropType<(value: string) => void>,
    },
} as const
export default timelineProps
