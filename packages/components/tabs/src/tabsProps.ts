import { PropType } from "vue";
import { Size, Item } from "../../utils/types";
import { CSSProperties } from "vue"

export const tabsProps = {
    // 类型
    type: {
        type: String as PropType<'line' | 'segment' | 'border'>,
        default: "line",
    },
    //大小
    size: {
        type: String as PropType<Size>,
        default: "medium",
    },
    //宽度
    itemWidth: {
        type: [String, Number],
        default: 'auto'
    },
    // 选中的值
    modelValue: {
        type: String as PropType<string>,
        default: null
    },
    // 当前的选项
    data: {
        type: Array as PropType<Item[]>,
        default: () => []
    },
    // 回调函数
    change: {
        type: Function as PropType<(item: Item) => void>,
    },
    style: {
        type: Object as PropType<CSSProperties>,
        default: () => { }
    },
    // 滑块滚动最终停留的位置
    scrollPosition: {
        type: String,
        default: 'start'
    },
    backgroundColor: {
        type: String,
        default: ''
    }
};
