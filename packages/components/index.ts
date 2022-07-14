/*
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-14 20:12:28
 */
import { App } from "vue";
export * from "./components";
import * as components from "./components";
import "../theme/theme.css";
import { vEllipsis } from "./utils/directive";
import "meri-icon/lib/style.css"
const install = (app: App, prefix: string = "M") => {
  // setupEllipsisDirective(app);
  app.directive("ellipsis", vEllipsis);
  Object.values(components).forEach((comp) => app.use(comp as any, prefix));
};

export default install;
