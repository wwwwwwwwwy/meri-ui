/**
 * @Description:  notification
 * @author: Xiao'Hong
 * @date: 2022/6/15
 * @fileName: notification
 */

import {VNode, PropType, ExtractPropTypes} from "vue";

const definePropType = <T>(val: any): PropType<T> => val

export const notificationTypes = [
    'success',
    'info',
    'warning',
    'error',
] as const

export const notificationProps = {
    customClass: {
        type: String,
        default: '',
    },
    dangerouslyUseHTMLString: {
        type: Boolean,
        default: false,
    },
    duration: {
        type: Number,
        default: 4500,
    },
    icon: {
        type: definePropType<string | Comment>([String, Object]),
        default: '',
    },
    id: {
        type: String,
        default: '',
    },
    message: {
        type: definePropType<string | VNode>([String, Object]),
        default: '',
    },
    offset: {
        type: Number,
        default: 0,
    },
    onClick: {
        type: definePropType<() => void>(Function),
        default: () => undefined,
    },
    onClose: {
        type: definePropType<() => void>(Function),
    },
    position: {
        type: String,
        values: ['top-right', 'top-left', 'bottom-right', 'bottom-left'],
        default: 'top-right',
    },
    showClose: {
        type: Boolean,
        default: true,
    },
    title: {
        type: String,
        default: '',
    },
    type: {
        type: String,
        values: [...notificationTypes, ''],
        default: '',
    },
    zIndex: {
        type: Number,
        default: 0,
    },
}

export type NotificationProps = ExtractPropTypes<typeof notificationProps>

export  type NotificationType = {}


export interface NotificationInterface {
    success(title: string): void;

    info(): void;

    error(title: string): void;
}
