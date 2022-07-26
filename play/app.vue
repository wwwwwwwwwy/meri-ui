<template>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  setup() {
    const content = ref('这是什么东西')
    const list = ref([
      {
        id: 1,
        name: 11,
      },
      {
        id: 1,
        name: 22,
      },
      {
        id: 1,
        name: 33,
      },
    ]);

    const clickItem = (...argu: any) => console.log(argu);

    return { list, clickItem, content };
  },
});
</script>
