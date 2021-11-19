import { App } from 'vue';
export * from './components'
import * as components from './components'
import(`./styles/theme/default.css`);

const install = (app: App, prefix: string = 'M') => {
    Object.values(components).forEach(comp => app.component(`${prefix}${comp.name}`, comp))
};

export default install;