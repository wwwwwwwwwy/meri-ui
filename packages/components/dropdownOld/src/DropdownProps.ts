import { PropType } from 'vue';
import { Disabled, Flow, Size, Item } from '../../utils/types';
import popupProps, { EventType } from "../../popup/src/PopupProps";

// 类型
export enum DropdownType {
    // 默认
    default = "default",
    // 主要
    primary = "primary",
    // 链接
    link = "link",
    // 文字
    text = "text",
}

export default {
    // 类型
    type: {
        type: String as PropType<DropdownType>,
        default: DropdownType.default
    },
    // 尺寸
    size: {
        type: String as PropType<Size>,
        default: Size.medium
    },
    // 禁用
    disabled: {
        type: Boolean as PropType<Disabled>,
        default: false
    },
    // 是否是分割按钮
    splitButton: {
        type: Boolean as PropType<boolean>,
        default: false
    },
    items: {
        type: Array as PropType<Item[]>,
        default: () => []
    },
    eventType: {
        type: String as PropType<EventType>,
        default: EventType.hover
    },
    // 是否展开弹窗
    open: {
        type: Boolean as PropType<boolean>,
        default: void 0
    },
    flow: {
        type: String as PropType<Flow>,
    },
} as const;