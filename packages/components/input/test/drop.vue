<template>
  <m-input v-model="value">
    <template #dropdown>
      <m-dropdown type="text" :items="items">前缀</m-dropdown>
    </template>
  </m-input>
  value:{{ value }}
</template>



<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  setup() {
    const value = ref("");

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

    return { value, items };
  },
});
</script>


<style lang="less" scoped>
.icon {
  cursor: pointer;
}
</style>
