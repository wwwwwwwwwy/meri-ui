import { defineComponent, h } from "vue";
import { MButton, MAvatar } from "../packages/index"
import demo from "./demo"

export default defineComponent({
  components: {
    MButton,
    MAvatar,
    demo
  },
  setup() {
    return () => (
      <div>
        {/* <demo />
        <m-btn>default</m-btn> */}
        <m-button >default111222</m-button>
        <div class="text-red-500 text-2xl">123</div>
        {/* <m-avatar size="small" src="/avatar-default.png"></m-avatar> */}
      </div>
    )
  }
})