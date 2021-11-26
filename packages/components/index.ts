import { App } from 'vue';
export * from './components'
import * as components from './components'

import '../theme/theme.css'

const install = (app: App, prefix: string = 'M') => {
    Object.values(components).forEach(comp => app.use(comp, prefix))
};

export default install;