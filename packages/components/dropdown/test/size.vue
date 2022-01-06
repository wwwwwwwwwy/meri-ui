<template>
  <m-dropdown :items="items" size="large">large</m-dropdown>
  <m-dropdown :items="items" size="medium">medium</m-dropdown>
  <m-dropdown :items="items" size="small">small</m-dropdown>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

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
        name: "法外狂徒",
      },
    ]);

    return { items };
  },
});
</script>
