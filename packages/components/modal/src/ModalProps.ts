/*
 * @Author: qiaoyingchun
 * @Date: 2022-12-28 14:26:51
 * @LastEditTime: 2024-05-08 10:24:06
 * @LastEditors: chenpeng1 chenpeng1@persagy.com
 * @Description:
 */
import { PropType } from 'vue'
import { ScrollbarProps } from '../../scrollbar'

// 类型
export enum ModalType {
	// 默认正常
	default = 'default',
	// 正常
	info = 'info',
	// 错误
	error = 'error'
}

const ModalProps = {
	// 类型
	type: {
		type: String as PropType<'default' | 'info' | 'error' | 'full'>,
		default: ModalType.default
	},
	// 弹窗打开关闭的控制
	visible: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	// 是否自动关闭
	autoClose: {
		type: Boolean as PropType<boolean>,
		default: true
	},
	// 弹窗标题
	title: {
		type: String as PropType<String>,
		default: null
	},
	// 弹窗标题超出隐藏或者换行
	titleOverflow: {
		type: Boolean as PropType<boolean>,
		default: true
	},
	// 弹窗宽度
	width: {
		type: Number as PropType<number>,
		default: 640
	},
	maxWidth: {
		type: Number as PropType<number>,
		default: 640
	},
	// 弹框高度
	height: {
		type: Number as PropType<string | number>,
		default: 0
	},
	// 二次弹窗的内容
	content: {
		type: String as PropType<String>,
		default: null
	},
	// 是否显示关闭按钮
	closeable: {
		type: Boolean as PropType<boolean>,
		default: true
	},
	// 是否支持esc 关闭
	escable: {
		type: Boolean as PropType<boolean>,
		default: true
	},
	// 距离顶部的距离
	topY: {
		type: String as PropType<string | number>,
		default: '0'
	},
	// 弹窗的z-index 层级
	zIndex: {
		type: Number as PropType<number>,
		default: 0
	},
	// 是否展示底部
	footer: {
		type: Boolean as PropType<boolean>,
		default: true
	},
	// 背景蒙层自定义的className
	modalClassName: {
		type: String as PropType<string>,
		default: ''
	},
	// 内容区域自定义className
	contentClassName: {
		type: String as PropType<string>,
		default: ''
	},
	lockScroll: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	// 弹框是否居中
	alignCenter: {
		type: Boolean as PropType<boolean>,
		default: true
	},
	// 传入的最大高度
	maxHeight: {
		type: Number as PropType<number>,
		default: 0
	},
	needScrollbar: {
		type: Boolean as PropType<boolean>,
		default: true
	},
	scrollbarAttrs: {
		type: Object as PropType<ScrollbarProps>,
		default: () => ({})
	},
	appendTo: {
		type: String as PropType<string>,
		default: 'body'
	}
} as const

export default ModalProps
