/*
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-16 18:14:31
 */
import { App, Directive } from "vue";
export * from "./components";
import * as components from "./components";
import "../theme/theme.css";
import { vEllipsis } from "./utils/directive";
const install = (app: App, prefix: string = "M") => {
  app.directive("ellipsis", vEllipsis);
  Object.values(components).forEach((comp) => app.use(comp as any, prefix));
};

export default install;
