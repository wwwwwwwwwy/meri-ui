/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-24 10:42:27
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2023-03-30 18:39:54
 * @Description:
 */

import { PropType } from 'vue'

export const stepsProps = {
	// 当前选中的值
	modelValue: {
		type: String as PropType<string>,
		default: null
	},
	// 间距 默认20/2
	space: {
		type: [String, Number] as PropType<string | number>,
		default: 20
	},
	// 传入的节点类型 默认圈圈无交互
	category: {
		type: String as PropType<string>,
		default: 'default'
	},
	// 方向 默认横向
	layout: {
		type: String as PropType<string>,
		default: 'vertical'
	},
	// 是否只读 默认带交互 true不能点击
	readonly: {
		type: String as PropType<string>,
		default: 'false'
	},
	// 尺寸 small medium
	size: {
		type: String as PropType<string>,
		default: 'medium'
	},
	// 线条类型
	lineType: {
		type: String as PropType<string>,
		default: 'solid'
	},
	// 是否使用默认的颜色 如果有传入颜色展示传入的颜色 category为default生效
	defaultColor: {
		type: Boolean as PropType<boolean>,
		default: true
	},
    // 默认设置开启
	defaultSet: {
		type: Boolean as PropType<boolean>,
		default: true
	},
	change: {
		type: Function as PropType<(current: any, context?: { e?: MouseEvent }) => void>
	}
} as const
export default stepsProps
