import { PropType } from 'vue'

export type FieldType = 'confirm' | 'alert'
export const messageBoxProps = {
	closeOnClickModal: {
		type: Boolean,
		default: true
	},
	title: {
		type: String,
		default: 'MessageBox'
	},
	content: {
		type: String,
		default: 'MessageBox content'
	},
	showCancelBtn: {
		type: Boolean,
		default: false
	},
	confirmBtnText: {
		type: String,
		default: '确定'
	},
	cancelBtnText: {
		type: String,
		default: '取消'
	},
	field: {
		type: String as PropType<FieldType>,
		default: 'confirm'
	}
}
