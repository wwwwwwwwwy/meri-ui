/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-24 10:42:27
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-07 09:55:47
 * @Description:
 */
import { PropType } from "vue"

export const timelineProps = {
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
    defaultColor: {
        type: Boolean as PropType<boolean>,
        default: true,
    },
} as const
export default timelineProps
