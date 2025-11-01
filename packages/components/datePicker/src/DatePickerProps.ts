// 日期类型
import {PropType} from 'vue'
import {Flow} from '../../utils/types'
import {PopoverProps} from '../../popover'

enum typeList {
    YEAR = 'year', // 年
    MONTH = 'month', // 月
    DATE = 'date', // 日
    DATETIME = 'datetime', // 日 + 时间点
    YEARRANGE = 'yearrange', // 年 + 区间
    MONTHRANGE = 'monthrange', // 月 + 区间
    DATERANGE = 'daterange', // 日 + 区间
    DATETIMERANGE = 'datetimerange', // 时间点 + 区间
    WEEK = 'week', // 周
    WEEKRANGE = 'weekrange', // 周范围
}

enum timeFormat {
    h = 'HH', // 小时
    hm = 'HH:mm', //小时 + 分钟
    hms = 'HH:mm:ss' // 小时 + 分钟 + 秒
}


export interface IRangeSelectTime {
    startTime: string
    endTime: string
    type?: string
}

export const typeSwitchData = [
    {id: 'date', name: '日'}, {id: 'week', name: '周'}, {id: 'month', name: '月'}, {id: 'year', name: '年'}
]

const DatePickerProps = {
    // 为空时的文案提示
    placeholder: {
        type: String,
        default: '选择日期'
    },
    // 前面的标题
    caption: {
        type: String,
        default: ''
    },
    // 选中项的绑定值
    modelValue: {},
    // 宽度，默认为240px
    width: {
        type: Number,
        default: 240
    },
    // 日期类型 - 默认为"日"
    type: {
        type: String,
        default: typeList.DATE
    },
    // 禁用
    disabled: {
        type: Boolean,
        default: false
    },
    // 是否允许清空
    clearable: {
        type: Boolean,
        default: true
    },
    // 时间组件
    timePicker: {
        type: Object,
        default: () => ({format: 'hms'})
    },
    // 错误信息
    errorInfo: {
        type: String,
        default: ''
    },
    // 下拉框弹出方向
    placement: {
        type: String as PropType<Flow | undefined>,
        default: undefined
    },
    // 可选择的范围，以"-"分割（eg:2021.01.01-2024.01.01）
    scope: {
        type: String,
        default: ''
    },
	itemMapHandle: {
        type: Function,
        default: undefined
    },

    // 自定义弹框className
    popoverClass: {
        type: String,
        default: ''
    },
    // 自定义显示结果格式
    format: {
        type: String,
        default: ''
    },
    // 自定义range类型显示结果分隔符，默认为'-'
    rangeSeparator: {
        type: String,
        default: '-'
    },
    // 同popover属性
    popoverAttrs: {
        type: Object as PropType<PopoverProps>,
        default: () => ({})
    },
    // 自定义placeholder显示样式
    placeholderStyle: {
        type: Object,
        default: () => ({
            color: 'var(--gray-400)'
        })
    },
    // 是否启用简易风格
    simpleStyle: {
        type: Boolean,
        default: false
    },
    // 天范围选择时，最大可选天数：开始日期选择后，超出最大天数的日期将被禁用
    maxAllowedDays: {
        type: Number,
        default: 0
    },
    // 隐藏年份选择器
    yearSelectHide: {
        type: Boolean,
        default: false
    },
    // 确定按钮禁用时的tips提示
    disabledTips: {
        type: String,
        default: '请选择日期'
    },
    // 范围类型是否仅显示单个看板 - 用于不允许跨年、跨月的情况
    singlePanel: {
        type: Boolean,
        default: false
    },
    // 单选禁用日期数组，用于指定某些年、月、天节点禁用（目前仅支持year类型）
    sigleDisabledDate: {
        type: Array,
        default: () => ([])
    },
    // 单选禁用日期，hover时提示文案
    sigleDisabledDateTips: {
        type: String,
        default: ''
    },
    // 点击确定时的钩子函数，用于确定前的校验
    beforeConfirmClick: {
        type: Function,
        default: undefined
    },
    // 下拉看板禁止关闭，用于特殊场景下用户需要控制看板不关闭的情况
    forbidPanelHide: {
        type: Boolean,
        default: false
    },
    // type=range类型，确定按钮属性，需要配合forbidPanelHide，否则点击确定后会自动关闭看板
    confirmBtnAttr: {
        disabled: false,
        loading: false
    },
    // 单看板默认显示的年（月）
    panelDefaultDate: {
        type: String,
        default: ''
    },
    // type=range,第一个看板默认显示的年（月）
    startPanelDefaultDate: {
        type: String,
        default: ''
    },
    endPanelDefaultDate: {
        type: String,
        default: ''
    },
    // 整个组件禁用时提示文案
    disabledTipsText: {
        type: String,
        default: ''
    },
    // scope之外禁用节点的提示文案
    scopeDisabledTipsText: {
        type: String,
        default: ''
    },
    // type=range确定按钮文案
    confirmBtnText: {
        type: String,
        default: "确定"
    },
    // type=range取消按钮文案
    cancelBtnText: {
        type: String,
        default: "取消"
    },
    // 看板内是否显示日、周、月、年切换
    showTypeSwitch: {
        type: Boolean,
        default: false
    },
    // showTypeSwitch=true时，是否开启范围选择
    typeSwitchRange: {
        type: Boolean,
        default: false
    },
    // showTypeSwitch=true时，自定义可以切换的类型列表
    typeSwitchList: {
        type: Array,
        default: () => (['date', 'week', 'month', 'year'])
    },
    // showTypeSwitch=true时，选中的时间类型
    typeSwitchSelected: {
        type: String,
        default: ''
    },
    toggleRange: {
        type: Boolean,
        default: false
    }
}

export {DatePickerProps, typeList, timeFormat}
