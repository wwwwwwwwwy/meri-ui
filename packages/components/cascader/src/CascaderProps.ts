import type {PropType, Ref} from 'vue'
import {Flow} from "../../utils/types";
import {PopoverProps} from "../../popover";

type CascaderNodeValue = string | number;
type CascaderNodePathValue = CascaderNodeValue[]
type CascaderValue =
    | CascaderNodeValue
    | CascaderNodePathValue
    | (CascaderNodeValue | CascaderNodePathValue)[]

interface CascaderOption extends Record<string, unknown> {
    id?: string
    name?: CascaderNodeValue
    children?: CascaderOption[]
    disabled?: boolean
    isLeaf?: boolean
}

enum Trigger {
    CLICK = 'click',
    HOVER = 'hover',
}

const CascaderProps = {
    // 双向绑定的值
    modelValue: [Number, String, Array] as PropType<CascaderValue>,
    // 宽度
    width: {
        type: [Number, String],
        default: 240,
    },
    // 标题
    caption: {
        type: String,
        default: "",
    },
    // 输入框占位文本
    placeholder: {
        type: String,
        default: "请选择",
    },
    // 数据列表
    options: {
        type: Array as PropType<CascaderOption[]>,
        default: () => [] as CascaderOption[],
    },
    // 触发方式
    trigger: {
        type: String,
        default: Trigger.CLICK,
    },
    // 是否多选
    multiple: {
        type: Boolean,
        default: false,
    },
    // 多选时，最多显示几个tab
    maxTagCount: {
        type: Number,
        default: 0
    },
    // 禁用
    disabled: {
        type: Boolean,
        default: false
    },
    // 显示完整路径
    showAllLevels: {
        type: Boolean,
        default: true
    },
    // 显示选中数量
    showSelectCount: {
        type: Boolean,
        default: false
    },
    // 是否允许清空选中项
    clearable: {
        type: Boolean,
        default: true
    },
    // 多选时tag最大宽度
    maxTagWidth: {
        type: Number,
        default: 78
    },
    // 是否支持搜索
    filterable: {
        type: Boolean,
        default: false,
    },
    // 是否带确定、取消按钮
    hasConfirm: {
        type: Boolean,
        default: false
    },
    // 下拉框弹出方向
    placement: {
        type: String as PropType<Flow | undefined>,
        default: 'bottom-start'
    },
    // 弹出框class
    popoverClass: {
        type: String as PropType<string>,
        default: ''
    },
    // 选中结果连接符
    rangeSeparator: {
        type: String as PropType<string>,
        default: ' / '
    },
    // 是否联动，仅多选且lastStage为false时生效
    // linkage: {
    //     type: Boolean,
    //     default: true
    // },
    // 父子节点取消关联，设置该属性为true时，可选择任意一级选项（单选仅trigger===hover生效）
    checkStrictly: {
        type: Boolean,
        default: false
    },
    //多选 - 仅末级显示复选框
    lastStage: {
        type: Boolean,
        default: false
    },
    // 选项唯一标识key，默认为id
    valueKey: {
        type: String,
        default: 'id'
    },
    // 选项显示文本key，默认为name
    labelKey: {
        type: String,
        default: 'name'
    },
    // 子集节点key，默认为children
    childrenKey: {
        type: String,
        default: 'children'
    },
    // 多选tags最大高度
    multipleTagsMaxHeight: {
        type: Number,
        default: 0
    },
    // 下拉看板每一层级的宽度，若不设置，默认为触发器width的一半
    dropPanelSingleWidth: {
        type: Number,
        default: 0
    },
    // 自定义placeholder显示样式
    placeholderStyle: {
        type: Object,
        default: () => ({
            color: 'var(--gray-400)'
        })
    },
    // 下拉看板渲染到指定元素
    teleportTo: {
        type: [String, Object] as PropType<string | Ref<HTMLElement>>,
        default: 'body'
    },
    // 是否启用简易风格
    simpleStyle: {
        type: Boolean,
        default: false
    },
    // 内容最大宽度，仅simpleStyle=true时生效
    maxWidth: {
        type: Number,
        default: 360
    },
    // 多选，hover选中数量，popver最大高度，超出显示滚动条
    multiplePopverMaxHeight: {
        type: Number,
        default: 360
    },
    // 同popover属性
    popoverAttrs: {
        type: Object as PropType<PopoverProps>,
        default: () => ({})
    },
    // 懒加载
    loadData: {
        type: Object,
        default: () => null
    },
    // 数据为空时，是否显示loading动画
    loading: {
        type: Boolean,
        default: false
    },

    // 失去焦点后自动清空筛选项
    autoClearSearch: {
        type: Boolean,
        default: true
    },
    tipsTagHandleName: Function,
    // 是否开启全选复选框
    hasCheckAll: {
        type: Boolean,
        default: false
    }
}

export {CascaderProps, Trigger};

