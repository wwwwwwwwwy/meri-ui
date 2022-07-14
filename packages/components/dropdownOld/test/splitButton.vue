<template>
  <m-dropdown :items="items" :splitButton="true" type="primary">primary</m-dropdown>
  <m-dropdown :items="items" :splitButton="true">default</m-dropdown>
  <m-dropdown :items="items" :splitButton="true" type="link">link</m-dropdown>
  <m-dropdown :items="items" :splitButton="true" type="text">text</m-dropdown>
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
