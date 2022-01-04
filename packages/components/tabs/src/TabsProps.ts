import { PropType } from "vue";
import { Disabled, Item } from "../../utils/types";


const tabsProps = {
    // 禁用
    disabled: {
        type: Boolean as PropType<Disabled>,
        default: false
    },
    // 当前的选项
    items: {
        type: Array as PropType<Item[]>,
        default: () => []
    },
    // 当前选中的值
    modelValue: {
        type: String as PropType<string>,
        default: null
    }
} as const;

export default tabsProps