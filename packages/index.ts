import { App } from 'vue';
export * from './components'
import * as components from './components'

const initDemand: string[] = Object.keys(components);

const install = (app: App, demand: string[] = initDemand) => {
    demand.forEach(component => {
        if (initDemand.includes(component)) app.component(component, components[component as keyof typeof components])
    });
};
export default install;