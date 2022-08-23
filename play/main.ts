/*
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-31 22:16:25
 */
import { createApp } from "vue";
import App from "./MergeTable.vue";
import meri from "../packages/components";
import "../packages/theme/index.less";
import "meri-icon/lib/style.css"
const app = createApp(App);
app.use(meri);
app.mount("#app");
