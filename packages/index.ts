import { App } from 'vue';
export * from './components'
import * as components from './components'
import(`./styles/theme/default.css`);
// 组件注册(支持全局注册，批量按需注册)
const initDemand: string[] = Object.keys(components);
const install = (app: App, demand: string[] = initDemand, theme?: string, prefix: string = 'M') => {
    // 引入其他样式变量
    if (theme) import(`./styles/theme/${theme}.css`);
    // 注册组件
    if (demand.length == 0) demand = initDemand;
    demand.forEach(component => {
        if (initDemand.includes(component)) app.component(prefix + component, components[component as keyof typeof components])
    });
};

export default install;