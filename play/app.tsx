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
          <m-checkbox onClick={click} modelValue={value.value}>checkbox</m-checkbox>
          <m-checkbox v-model={value.value}>checkbox</m-checkbox>
        </div>
      </div>
    )
  }
})