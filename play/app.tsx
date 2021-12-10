import { defineComponent, h, ref } from "vue";
import {RouterLink, RouterView} from 'vue-router';
export default defineComponent({

  setup() {
    let value = ref("checked");
    const click = (state: string, e: Event) => {
      value.value = state;
    };


    const slots = {
      header: () => (
        <h2>Header</h2>
      )
    }

    return () => (
      <div>
        <div id="nav">
          <RouterLink to="/avatar">avatar</RouterLink>
          <RouterView/>
        </div>
        {/*<div>*/}
        {/*<m-select v-slots={slots}><div style="background:red;">111</div></m-select>*/}
        {/*</div>*/}
      </div>
    )
  }
})