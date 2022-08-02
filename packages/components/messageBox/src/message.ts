import { ref, createApp, App } from 'vue'
import messageBox from './message-box'
import { FieldType } from './message-box-type'
// 创建的实例
const instance = ref()
export type FieldsType = Array<FieldType>
const fields: FieldsType = ['confirm', 'alert']
export const MessageBox = (options: any) => {
	const MessageBoxApp = createApp(messageBox, options)
	return new Promise((resolve, reject) => {
		showMessageBox(MessageBoxApp, { resolve, reject })
	})
}
fields.forEach(field => {
	MessageBox[field] = (options: any) => {
		options.field = field
		return MessageBox(options)
	}
})

function showMessageBox(
	app: App<Element>,
	{ resolve, reject }: { resolve: (value: unknown) => void; reject: (value: unknown) => void }
) {
	const oFragment: DocumentFragment = document.createDocumentFragment()
	instance.value = app.mount(oFragment as any)
	document.body.appendChild(oFragment)
}
