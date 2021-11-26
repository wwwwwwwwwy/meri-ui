import { defineComponent, h } from "vue";
import { MButton, MAvatar } from "../packages/components"

export default defineComponent({
  components: {
    MButton,
    MAvatar,
  },
  setup() {
    return () => (
      <div>
        <div>
          <p><m-button type="primary" >primary</m-button></p>
          <p><m-button type="error" >error</m-button></p>
          <p><m-button type="default" >default</m-button></p>
          <p><m-button type="link" >link</m-button></p>
          <p><m-button type="text" >text</m-button></p>
        </div>
        <div>
          <p><m-button size="large">large</m-button></p>
          <p><m-button size="medium">medium</m-button></p>
          <p><m-button size="small">small</m-button></p>
        </div>
        <div>
          <p><m-button size="large" shape="circle">circle</m-button></p>
          <p><m-button size="medium" shape="circle">circle</m-button></p>
          <p><m-button size="medium" shape="round">round</m-button></p>
        </div>
      </div>
    )
  }
})