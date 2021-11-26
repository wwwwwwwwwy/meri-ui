import { createApp } from "vue";
import App from "./app";
import "../packages/theme/index.less"
import meri from "../packages/components"


const app = createApp(App);
app.use(meri);

app.mount("#app");
