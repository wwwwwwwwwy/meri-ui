/*
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-13 14:54:19
 */
import { App, Directive } from "vue";
export * from "./components";
import * as components from "./components";
import "../theme/theme.css";
import { vEllipsis } from "./utils/directive";
import { setupEllipsisDirective } from "./directives/ellipsis";


const install = (app: App, prefix: string = "M") => {
  // setupEllipsisDirective(app);
  app.directive("ellipsis", vEllipsis);
  Object.values(components).forEach((comp) => app.use(comp as any, prefix));
};

export default install;
