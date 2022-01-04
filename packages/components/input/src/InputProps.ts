import { PropType } from "vue";
import { Disabled } from "../../utils/types";

const inputProps = {
    // 禁用
    disabled: {
        type: Boolean as PropType<Disabled>,
        default: false
    },
    // 当前输入框的值
    modelValue: {
        type: String as PropType<string>,
    },
} as const;


export default inputProps;