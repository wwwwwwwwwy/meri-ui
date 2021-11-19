"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    Object.defineProperty(o, k2, { enumerable: true, get: function() { return m[k]; } });
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
__exportStar(require("./components"), exports);
const components = require("./components");
Promise.resolve().then(() => require(`./styles/theme/default.css`));
const initDemand = Object.keys(components);
const install = (app, demand = initDemand, theme, prefix = 'M') => {
    if (theme)
        Promise.resolve().then(() => require(`./styles/theme/${theme}.css`));
    if (demand.length == 0)
        demand = initDemand;
    demand.forEach(component => {
        if (initDemand.includes(component))
            app.component(prefix + component, components[component]);
    });
};
exports.default = install;
