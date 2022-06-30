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
    //是否
    dangerouslyUseHTMLString: {
        type: Boolean,
        default: false,
    },
    //关闭时长
    duration: {
        type: Number,
        default: 4500,
    },
    //图标
    icon: {
        type: definePropType<string | Comment>([String, Object]),
        default: '',
    },
    //消息
    message: {
        type: definePropType<string | VNode>([String, Object]),
        default: '',
    },
    //偏移
    offset: {
        type: Number,
        default: 0,
    },
    //点击
    onClick: {
        type: definePropType<() => void>(Function),
        default: () => undefined,
    },
    //关闭回调
    onClose: {
        type: definePropType<() => void>(Function),
    },
    //位置
    position: {
        type: String,
        values: ['right-top', 'left-top', 'bottom-right', 'bottom-left', 'top', 'bottom'],
        default: 'right-top',
    },
    // 是否显示关闭按钮
    showClose: {
        type: Boolean,
        default: true,
    },
    // 表格
    title: {
        type: String,
        default: '',
    },
    // 层级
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

    warning(title: string): void;

    create(props: NotificationProps): void;
}
