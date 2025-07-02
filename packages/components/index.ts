import 'core-js/actual'
import { App } from 'vue'
export * from './components'
export * from './utils/teleportScope'
import * as components from './components'
import { vEllipsis } from './utils/ellipsis'
import 'vite/modulepreload-polyfill'
import '../theme/theme.css'
import 'meri-icon/lib/style.css'
const install = (app: App, prefix: string = 'M') => {
	app.directive('ellipsis', vEllipsis)

	for (const [key, value] of Object.entries(components)) {
		// Message 不用注册到对应得全局组件中，因为 Message 需要单独注册
		if (value.install) {
			app.use(value as any, prefix)
		}
	}
}

export default install
