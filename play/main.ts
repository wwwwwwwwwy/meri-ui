/*
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-26 17:06:47
 */
import { createApp } from "vue";
import App from "./appBaseTableDrag.vue";
import meri from "../packages/components";
import overlay from "../packages/components/overlay";
import popover from "../packages/components/popoverConfirm";
import "../packages/theme/index.less";
import "meri-icon/lib/style.css"
const app = createApp(App);
app.use(meri);
app.use(overlay);
app.use(popover);
app.mount("#app");
