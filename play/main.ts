import { createApp } from "vue";
import App from "./app";
// import App from "./app.vue";
import "../packages/index.less"
import meri from "../packages/index"


const app = createApp(App);
app.use(meri);

app.mount("#app");
