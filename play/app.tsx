import { defineComponent, h } from "vue";
import { MButton, MAvatar } from "../packages/index"
import demo from "./demo"
console.log(MButton)
export default defineComponent({
  components: {
    MButton,
    MAvatar,
    demo
  },
  setup() {
    return () => (
      <div>
        <demo />
        <m-btn>default</m-btn>
        <m-button>default</m-button>
        <m-avatar size="small" src="/avatar-default.png"></m-avatar>
      </div>
    )
  }
})