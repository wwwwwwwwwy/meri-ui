import { defineComponent, h, ref, Transition } from "vue";
import { $Message } from "../packages/components";
import {RouterLink, RouterView} from 'vue-router';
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

    return () => (
      <div>
        <div id="nav">
          <RouterLink to="/avatar">avatar</RouterLink>
          <RouterView/>
        </div>
        <m-button onClick={click}>
          点我
        </m-button>
      </div>
    )
  }
})