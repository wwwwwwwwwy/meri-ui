export * from './components';
import * as components from './components';
import(`./styles/theme/default.css`);
const initDemand = Object.keys(components);
const install = (app, demand = initDemand, theme, prefix = 'M') => {
    if (theme)
        import(`./styles/theme/${theme}.css`);
    if (demand.length == 0)
        demand = initDemand;
    demand.forEach(component => {
        if (initDemand.includes(component))
            app.component(prefix + component, components[component]);
    });
};
export default install;
