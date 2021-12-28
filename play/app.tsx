import { defineComponent, h, ref, Transition } from "vue";
import { $Message } from "../packages/components";
export default defineComponent({

  setup() {
    let value = ref("checked");

    const show = ref(false);

    const click = (state: string, e: Event) => {

      if (new Date().getTime() % 2) {
        $Message.success("success")
      } else {
        $Message.error("error")
      }

      // $Message.error("error")
    };


    const slots = {
      header: () => (
        <span>Header</span>
      )
    }

    console.log(show.value)

    return () => (
      <div>
        {/* <ul>
          <li><m-button type="primary">主要按钮</m-button></li>
          <li><m-button type="default" >默认按钮</m-button></li>
          <li><m-button type="primary" disabled >置灰按钮</m-button></li>
          <li><m-button type="error" >删除按钮</m-button></li>
          <li><m-button type="text" ><m-icon type="icon-IconDownload"></m-icon>图标文字按钮</m-button></li>
          <li><m-button type="link">文字按钮</m-button></li>
          <li><m-button type="text" ><m-icon type="icon-IconEdit"></m-icon></m-button></li>
          <li><m-button type="text" ><m-icon type="icon-IconDelete"></m-icon></m-button></li>
        </ul>
        <ul>
          <li><m-checkbox modelValue='checked'>选中</m-checkbox></li>
          <li><m-checkbox modelValue='uncheck'>未选中</m-checkbox></li>
          <li><m-checkbox modelValue='notNull'>部分勾选</m-checkbox></li>
        </ul>
        <ul>
          <li><m-radio modelValue='checked'>选中</m-radio></li>
          <li><m-radio modelValue='uncheck'>未选中</m-radio></li>
          <li><m-radio modelValue='uncheck' disabled>未选中</m-radio></li>
        </ul> */}
        <ul>
          <li>
            123
            <m-dropdown type="primary">primary</m-dropdown>
          </li>
          {/* <li>
            <m-dropdown type="default">default</m-dropdown>
          </li>
          <li>
            <m-dropdown type="primary" size="large">large</m-dropdown>
          </li>
          <li>
            <m-dropdown type="primary" size="medium">medium</m-dropdown>
          </li>
          <li>
            <m-dropdown type="primary" flow="bottomRight" size="small">small</m-dropdown>
          </li> */}
        </ul>
      </div>
    )
  }
})