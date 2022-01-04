import { PropType } from "vue";
import { Disabled, Size } from '../../utils/types';

// 类型
export enum ButtonType {
    // 默认
    default = "default",
    // 主要
    primary = "primary",
    // 错误
    error = "error",
    // 链接
    link = "link",
    // 文字
    text = "text",
    // 图标
    // icon = "icon",
}

export enum ButtonShape {
    // 圆
    circle = "circle",
    // 椭圆
    round = "round"
}

const buttonProps = {
    // 尺寸
    size: {
        type: String as PropType<Size>,
        default: Size.medium
    },
    // 类型
    type: {
        type: String as PropType<ButtonType>,
        default: ButtonType.default
    },
    // 圆角
    shape: {
        type: String as PropType<ButtonShape>
    },
    // 禁用
    disabled: {
        type: Boolean as PropType<Disabled>,
        default: false
    },
    icon: {
        type: String as PropType<String>,
        default: false
    },
    loading: {
        type: Boolean as PropType<boolean>,
        default: false
    }
} as const;

export default buttonProps;