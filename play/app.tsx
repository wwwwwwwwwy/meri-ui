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
          <m-breadcrumb onClick={click} modelValue={value.value}>checkbox</m-breadcrumb>
          <m-breadcrumb v-model={value.value}>checkbox</m-breadcrumb>
        </div>
      </div>
    )
  }
})