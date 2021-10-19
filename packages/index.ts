import { App } from 'vue';
export * from './components'
import * as components from './components'

// 引入全局css变量
import './styles/variable.css';

// 组件注册(支持全局注册，批量按需注册)
const initDemand: string[] = Object.keys(components);
const install = (app: App, demand: string[] = initDemand, dark = false, prefix = 'M') => {
    if (dark) import('./styles/variable.css');
    demand.forEach(component => {
        if (initDemand.includes(component)) app.component(prefix + component, components[component as keyof typeof components])
    });
};

export default install;