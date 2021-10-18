import { App } from 'vue';
export * from './components'
import * as components from './components'

// 引入全局css变量
const cssVar = await import('./styles/variable.css');
document.createElement('style').innerHTML = cssVar.default;

// 组件注册
const initDemand: string[] = Object.keys(components);
const install = (app: App, demand: string[] = initDemand, prefix = 'M') => {
    demand.forEach(component => {
        if (initDemand.includes(component)) app.component(prefix + component, components[component as keyof typeof components])
    });
};

export default install;