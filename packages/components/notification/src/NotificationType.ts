/**
 * @Description:  notification
 * @author: Xiao'Hong
 * @date: 2022/6/15
 * @fileName: notification
 */

import {VNode, PropType, ExtractPropTypes, VNodeChild, ExtractDefaultPropTypes} from "vue";

const definePropType = <T>(val: any): PropType<T> => val

export enum PositionEnum {
    "left-top" = "left-top",
    "left-bottom" = "left-bottom",
    "right-top" = "right-top",
    "right-bottom" = "right-bottom",
    "top" = "top",
    "bottom" = "bottom"
}


export interface ApiOptions {
    position?: keyof typeof PositionEnum,
    title?: string | VNodeChild,
    onClose?: () => void;
    offset?: number;
    duration?: number;
    content?: string | VNodeChild;
    icon?: string;
    onClick?: () => void;
    closable?: boolean;
    action?: string | VNodeChild;
    maxCount?: number;
    footer?: string | VNodeChild;
}


export const notificationProps = {
    //位置
    position: {
        type: String as PropType<keyof typeof PositionEnum>,
        default: PositionEnum["left-top"],
    },
    title: {
        type: definePropType<string | VNode>([String, Object]),
        default: "通知",
    }

}




