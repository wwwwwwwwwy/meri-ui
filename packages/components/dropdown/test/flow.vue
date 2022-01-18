<template>
  <m-dropdown
    type="primary"
    :flow="'topLeft'"
    :eventType="'click'"
    :items="items"
    >Click
  </m-dropdown>
  <m-dropdown
    type="primary"
    :eventType="'click'"
    :items="items"
    >Click
  </m-dropdown>
</template>


<script lang="ts">
import { defineComponent, ref, Slot } from "vue";

export default defineComponent({
  setup() {
    const items = ref([
      {
        id: "1",
        name: "张三",
      },
      {
        id: "2",
        name: "李四",
      },
      {
        id: "3",
        name: "法外狂徒法外狂徒法外狂徒",
      },
    ]);

    return { items };
  },
});
</script>