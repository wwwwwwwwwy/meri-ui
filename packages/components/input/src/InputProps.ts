import { PropType } from "vue";
import { Disabled } from "../../utils/types";

const inputProps = {

    // 当前输入框的值
    modelValue: {
        type: String as PropType<string>,
    },
    // 错误信息
    errorText: {
        type: String as PropType<string>,
    },
    type: {
        type: String as PropType<string>,
        default: "input"
    },
    maxlength: {
        type: Number as PropType<number>,
    },
    clear: {
        type: Boolean as PropType<boolean>,
    },
    disabled: {
        type: Boolean as PropType<boolean>,
    }
} as const;


export default inputProps;