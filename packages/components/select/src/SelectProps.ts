import { PropType } from 'vue'
import { Flow } from '../../utils/types'
import { Disabled, Item } from '../../utils/types'

// 下拉框的属性
export const selectProps = {
	// 当前下拉框的值
	modelValue: {
		type: [String, Array] as PropType<string | string[]>,
		default: ''
	},
	// 下拉选项值
	options: {
		type: Array as PropType<Item[]>,
		default: []
	},
	// 禁用
	disabled: {
		type: Boolean as PropType<Disabled>,
		default: false
	},
	// 是否可以清空选项
	clearable: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	// 可搜索
	searchable: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	// 是否多选
	multiple: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	// 是否多选 0 就是不限制
	multipleLimit: {
		type: Number as PropType<number>,
		default: 0
	},
	// 	多选时候的显示模式
	mode: {
		type: String as PropType<'multiple' | 'tags'>,
		default: 'multiple'
	},
	// placeholder
	placeholder: {
		type: String as PropType<string>,
		default: '请选择'
	},
	// 尺寸选择
	size: {
		type: [String, Number] as PropType<number | 'small' | 'medium' | 'large'>,
		default: 'medium'
	},
	// 最多显示多少个 tag 剩余的显示+n
	maxTagCount: {
		type: Number as PropType<number>,
		default: 0
	},
	// 最大显示的 tag 文本长度
	maxTagTextLength: {
		type: Number as PropType<number>,
		default: 0
	},
	// 下拉框弹出方向
	flow: {
		type: String as PropType<Flow | undefined>,
		default: undefined
	},
	// TODO: 将要实现的属性↓

	// 下拉菜单和选择器同宽
	dropdownMatchSelectWidth: {
		type: Boolean as PropType<boolean>,
		default: true
	}
} as const

// 下拉框的插槽
export const selectSlots = [
	// 自定义前置标题
	'prefix',
	// 自定义的选择框后缀图标
	'suffixIcon',
	// 自定义的多选框清除图标
	'clearIcon',
	// 自定义触发器
	'trigger',
	// 当下拉列表为空时显示的内容
	'empty',
	// 下拉框的header
	'panelHeader',
	// 下拉框的footer
	'panelFooter',
	// 自定义下拉框内容
	'panelContent',
	'default'
]

// 下拉框触发的事件
export const selectEmits = [
	'update:modelValue',
	'search', //	文本框值变化时回调	function (value: string)
	// TODO:  未实现
	'change', //	选中 option，或 input 的 value 变化（combobox 模式下）时，调用此函数	function (value, option: Option/ Array<Option>)
	'remove',
	'blur', //	失去焦点的时回调
	'focus' //	获得焦点时回调	function
]

export default selectProps
