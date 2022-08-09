import { PropType } from 'vue'
import { Disabled, TimeType } from '../../utils/types'

// 下拉框的属性
export const TimePickerTriggerProps = {
	range: {
		type: Boolean as PropType<boolean>,//是否开启时间段
		default: false
	},
	placeholder: {
		type: String as PropType<string>,
		default: ''
	},
	hideClear: {
		type: Boolean as PropType<boolean>,//是否隐藏删除icon
		default: false
	},
	time: {
		type: String as PropType<string>,
		default: ''
	},
	format: {
		type: String as unknown as PropType<TimeType>,
		default: 'hms'
	},
	modelValue:{
		type: String as PropType<string>,
		default: ''
	},
	// // 当前下拉框的值
	// modelValue: {
	// 	type: [String, Array] as PropType<string | string[]>,
	// 	default: ''
	// },
	// // 下拉选项值
	// options: {
	// 	type: Array as PropType<Item[]>,
	// 	default: []
	// },
	// // 禁用
	disabled: {
		type: Boolean as PropType<Disabled>,
		default: false
	},
	currentTime:{
		type: Boolean as PropType<boolean>,
		default: false
	}
	// prefix: {
	// 	type: String as PropType<string>,
	// 	default: ''
	// },
	// // 是否可以清空选项
	// clearable: {
	// 	type: Boolean as PropType<boolean>,
	// 	default: false
	// },
	// // 可搜索
	// searchable: {
	// 	type: Boolean as PropType<boolean>,
	// 	default: false
	// },
	// // 确认后自动清除搜索结果
	// autoClearSearch: {
	// 	type: Boolean as PropType<boolean>,
	// 	default: true
	// },
	// // 是否多选
	// multiple: {
	// 	type: Boolean as PropType<boolean>,
	// 	default: false
	// },
	// // 当多选时, 是否需要确定取消按钮
	// hasConfirm: {
	// 	type: Boolean as PropType<boolean>,
	// 	default: false
	// },
	// // 是否多选 0 就是不限制
	// multipleLimit: {
	// 	type: Number as PropType<number>,
	// 	default: 0
	// },
	// // 	多选时候的显示模式
	// mode: {
	// 	type: String as PropType<'multiple' | 'tags'>,
	// 	default: 'multiple'
	// },
	// // placeholder
	// placeholder: {
	// 	type: String as PropType<string>,
	// 	default: ''
	// },
	// // 尺寸选择
	// size: {
	// 	type: [String, Number] as PropType<number | 'small' | 'medium' | 'large' | 'auto'>,
	// 	default: 'medium'
	// },
	// // 尺寸选择
	// menuSize: {
	// 	type: [String, Number] as PropType<number | 'small' | 'medium' | 'large' | 'auto'>,
	// 	default: 0
	// },

	// // 自定义下拉菜单可滚动区域的最大高度
	// maxScrollHeight: {
	// 	type: Number as PropType<number | undefined>,
	// 	default: undefined
	// },
	// // 最多显示多少个 tag 剩余的显示+n
	// maxTagCount: {
	// 	type: Number as PropType<number>,
	// 	default: 0
	// },
	// // 最大显示的 tag 文本长度
	// maxTagTextLength: {
	// 	type: Number as PropType<number>,
	// 	default: 0
	// },
	// // 下拉框弹出方向
	// placement: {
	// 	type: String as PropType<Flow | undefined>,
	// 	default: undefined
	// },
	// // 是否开启虚拟滚动
	// virtual: {
	// 	type: Boolean as PropType<boolean>,
	// 	default: false
	// },
	// // 是否显示空插槽 此处可以自定义是否显示
	// isShowEmpty: {
	// 	type: Boolean as PropType<boolean | undefined>,
	// 	default: undefined
	// },
	// // 树下拉选组件专用的一些特性
	// isTree: {
	// 	type: Boolean as PropType<boolean>,
	// 	default: false
	// }
} as const

export const TimePickerProps = {
	// ...TimePickerTriggerProps,
	time: {
		type: String as PropType<string>,
		default: ''
	},
	format: {
		type: String as unknown as PropType<TimeType>,
		default: 'hms'
	},
	range: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	modelValue:{
		type: String as PropType<string>,
		default: ''
	},
	// // 下拉选项值
	// options: {
	// 	type: Array as PropType<Item[]>,
	// 	default: []
	// },
	// // 禁用
	disabled: {
		type: Boolean as PropType<Disabled>,
		default: false
	},
	currentTime:{
		type: Boolean as PropType<boolean | undefined>,
		default: false
	}
	// prefix: {
	// 	type: String as PropType<string>,
	// 	default: ''
	// },
	// // 是否可以清空选项
	// clearable: {
	// 	type: Boolean as PropType<boolean>,
	// 	default: false
	// },
	// // 可搜索
	// searchable: {
	// 	type: Boolean as PropType<boolean>,
	// 	default: false
	// },
	// // 确认后自动清除搜索结果
	// autoClearSearch: {
	// 	type: Boolean as PropType<boolean>,
	// 	default: true
	// },
	// // 是否多选
	// multiple: {
	// 	type: Boolean as PropType<boolean>,
	// 	default: false
	// },
	// // 当多选时, 是否需要确定取消按钮
	// hasConfirm: {
	// 	type: Boolean as PropType<boolean>,
	// 	default: false
	// },
	// // 是否多选 0 就是不限制
	// multipleLimit: {
	// 	type: Number as PropType<number>,
	// 	default: 0
	// },
	// // 	多选时候的显示模式
	// mode: {
	// 	type: String as PropType<'multiple' | 'tags'>,
	// 	default: 'multiple'
	// },
	// // placeholder
	// placeholder: {
	// 	type: String as PropType<string>,
	// 	default: ''
	// },
	// // 尺寸选择
	// size: {
	// 	type: [String, Number] as PropType<number | 'small' | 'medium' | 'large' | 'auto'>,
	// 	default: 'medium'
	// },
	// // 尺寸选择
	// menuSize: {
	// 	type: [String, Number] as PropType<number | 'small' | 'medium' | 'large' | 'auto'>,
	// 	default: 0
	// },

	// // 自定义下拉菜单可滚动区域的最大高度
	// maxScrollHeight: {
	// 	type: Number as PropType<number | undefined>,
	// 	default: undefined
	// },
	// // 最多显示多少个 tag 剩余的显示+n
	// maxTagCount: {
	// 	type: Number as PropType<number>,
	// 	default: 0
	// },
	// // 最大显示的 tag 文本长度
	// maxTagTextLength: {
	// 	type: Number as PropType<number>,
	// 	default: 0
	// },
	// // 下拉框弹出方向
	// placement: {
	// 	type: String as PropType<Flow | undefined>,
	// 	default: undefined
	// },
	// // 是否开启虚拟滚动
	// virtual: {
	// 	type: Boolean as PropType<boolean>,
	// 	default: false
	// },
	// // 是否显示空插槽 此处可以自定义是否显示
	// isShowEmpty: {
	// 	type: Boolean as PropType<boolean | undefined>,
	// 	default: undefined
	// },
	// // 树下拉选组件专用的一些特性
	// isTree: {
	// 	type: Boolean as PropType<boolean>,
	// 	default: false
	// }
} as const
// // 下拉框触发的事件
// export const selectEmits = [
// 	'update:modelValue',
// 	'search', //	文本框值变化时回调	function (value: string)
// 	'change', //	选中 option，或 input 的 value 变化（combobox 模式下）时，调用此函数	function (value, option: Option/ Array<Option>)
// 	'remove', // 移除事件, 返回被移除的Item对象
// 	'clear', // 清空事件
// 	'blur', //	失去焦点的时回调
// 	'focus', //	获得焦点时回调	function
// 	'confirm', //	点击确定事件 function (value: string[])
// 	'cancel' //	点击取消事件 function (value: string[])
// ]

export default TimePickerProps
