/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-24 10:42:27
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-14 09:31:40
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
    readonly: {
        type: Boolean as PropType<boolean>,
        default: false,
    },
    size: {
        type: String as PropType<string>,
        default: "medium",
    },
    lineType: {
        type: String as PropType<string>,
        default: "solid",
    },
    defaultColor: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    reverse: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
    //
    onChange: {
        type: Function as PropType<(current: any, context?: { e?: MouseEvent }) => void>,
    },
} as const
export default timelineProps
