import { createApp } from "vue";
import App from "./app";
import "../packages/theme/index.less"
import meri from "../packages/components"
import router from './router'

const app = createApp(App);
app.use(meri);
app.use(router);
app.mount("#app");
