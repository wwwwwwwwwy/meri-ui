import { createApp } from "vue";
import App from "./app.vue";
import meri from "../packages/components";
import "../packages/theme/index.less";
const app = createApp(App);
app.use(meri);
app.mount("#app");
