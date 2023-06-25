/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-24 10:42:27
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2023-06-15 18:18:19
 * @Description:
 */
import { PropType } from 'vue'

export const stepProps = {
	// 节点索引默认从0开始
	index: {
		type: [String, Number] as PropType<string | number>,
		default: 0
	},
	// 节点标题
	title: {
		type: String as PropType<string>,
		default: ''
	},
	// 节点描述文案
	description: {
		type: String as PropType<string>,
		default: ''
	},
	defaultImg: {
		type: String as PropType<string>,
		default: ''
	},
	activeImg: {
		type: String as PropType<string>,
		default: ''
	},
	// 当category为icon时必须传入
	icon: {
		type: String as PropType<string>,
		default: 'IconMeriComponentDialogLinear'
	},
	// 节点背景色
	color: {
		type: String as PropType<string>,
		default: '#c4c9cf'
	},
	// 节点状态
	status: {
		type: String as PropType<string>,
		default: null
	}
} as const
export default stepProps
