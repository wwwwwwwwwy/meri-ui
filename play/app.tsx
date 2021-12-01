import { defineComponent, h, ref } from "vue";
export default defineComponent({

  setup() {
    let value = ref("checked");
    const click = (state: string, e: Event) => {
      value.value = state;
    };


    return () => (
      <div>
        <div>
          <m-button onClick={click} modelValue={value.value}>checkbox</m-button>
          <m-button v-model={value.value}>checkbox</m-button>
        </div>
      </div>
    )
  }
})