import { PropType } from 'vue'

export const SidebarProps = {
	// 宽
	width: {
		type: [String, Number],
		default: 680
	},
	minwidth: {
		type: Number as PropType<number>,
		default: 240
	},
	maxwidth: {
		type: Number as PropType<number>,
		default: 680
	},
	// 显示left栏
	show: {
		type: Boolean as PropType<boolean>,
		default: true
	},
	/**
	 * 常驻收缩按钮，默认true，如果为false，则需要手动调用toggle方法来收缩
	 */
	resident: {
		type: Boolean as PropType<boolean>,
		default: true
	},
	// 开启改变大小
	changeSize: {
		type: Boolean as PropType<boolean>,
		default: true
	},
	// 添加到弹窗上的样式
	classList: {
		type: Object as PropType<string[]>,
		default: () => []
	}
}
