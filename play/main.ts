import { createApp } from "vue";
import App from "./app.vue";
import meri from "../packages/components";
import "../packages/theme/index.less";
const app = createApp(App);

// app.config.performance = true;
// console.log(meri);
console.log(meri);

app.use(meri);
app.mount("#app");
