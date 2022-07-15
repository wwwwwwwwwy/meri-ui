import {PropType} from "vue";
import {Flow} from "../../utils/types";
import {Disabled, Item} from "../../utils/types";


// 下拉框的属性
export const selectProps = {
    // 禁用
    disabled: {
        type: Boolean as PropType<Disabled>,
        default: false
    },
    // 支持清楚
    allowClear: {
        type: Boolean as PropType<boolean>,
        default: false
    },
    // 是否在选中项后清空搜索框，只在 mode 为 multiple 或 tags 时有效。
    autoClearSearchValue: {
        type: Boolean as PropType<boolean>,
        default: false
    },
    // 下拉菜单和选择器同宽
    dropdownMatchSelectWidth: {
        type: Boolean as PropType<boolean>,
        default: true
    },
    // 最多显示多少个 tag
    maxTagCount: {
        type: Number as PropType<number>,
    },
    // 最大显示的 tag 文本长度
    maxTagTextLength: {
        type: Number as PropType<number>,
    },
    // 	设置 Select 的模式为多选或标签
    mode: {
        type: String as PropType<'default' | 'multiple' | 'tags' | 'combobox'>,
    },
    // placeholder
    placeholder: {
        type: String as PropType<string>,
        default: "请选择"
    },
    // 可搜索
    showSearch: {
        type: Boolean as PropType<boolean>,
        default: false
    },
    // 是否显示下拉小箭头
    showArrow: {
        type: Boolean as PropType<boolean>,
        default: false
    },
    // 当前下拉框的值
    moduleValue: {
        type: Object as PropType<string[] | string>,
        default: ""
    },
    // 下拉选项值
    options: {
        type: Array as PropType<Item[]>,
        default: []
    },
    // 是否默认展开下拉菜单
    defaultOpen: {
        type: Boolean as PropType<boolean>,
    },
    // 是否展开下拉菜单
    open: {
        type: Boolean as PropType<boolean>,
    },
    flow: {
        type: String as PropType<Flow>,
        default: Flow.bottomLeft
    }
} as const;

// 下拉框的插槽
export const selectSlots = [
    // 自定义下拉框内容
    "dropdownRender",
    // 当下拉列表为空时显示的内容
    "notFoundContent",
    // 自定义的选择框后缀图标
    "suffixIcon",
    // 自定义的多选框清除图标
    "clearIcon",
    // 在 tags 和 multiple 模式下自动分词的分隔符
    "tokenSeparators",
]

// 下拉框触发的事件
export const selectEmits = [
    "blur", //	失去焦点的时回调
    "change", //	选中 option，或 input 的 value 变化（combobox 模式下）时，调用此函数	function (value, option: Option/ Array<Option>)
    "deselect", //	取消选中时调用，参数为选中项的 value(或 key) 值，仅在 multiple 或 tags 模式下生效	function (value，option: Option)
    "focus", //	获得焦点时回调	function
    "inputKeyDown", //	键盘按下时回调	function
    "mouseenter", //	鼠标移入时回调	function
    "mouseleave", //	鼠标移出时回调	function
    "popupScroll", //	下拉列表滚动时的回调	function
    "search", //	文本框值变化时回调	function (value: string)
    "select", //	被选中时调用，参数为选中项的 value(或 key) 值	function (value, option: Option)
    "dropdownVisibleChange", //	展开下拉菜单的回调
]

export default selectProps;
