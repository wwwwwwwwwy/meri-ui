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
          <p><m-button type="primary">primary</m-button></p>
          <p><m-button type="error" >error</m-button></p>
          <p><m-button type="default" >default</m-button></p>
          <p><m-button type="primary" disabled="true" >primary</m-button></p>
          <p><m-button type="link" >link</m-button></p>
          <p><m-button type="text" >text</m-button></p>
          <p><m-button type="icon">icon</m-button></p>
        </div>
        <div>
          <p><m-button type="primary" size="large">large + primary</m-button></p>
          <p><m-button type="primary" size="medium">medium+ primary</m-button></p>
          <p><m-button type="primary" size="small">small + primary</m-button></p>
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