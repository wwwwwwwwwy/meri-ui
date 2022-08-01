<template>
  <m-radio-group v-model="radio">
    <m-radio label="111111">111111</m-radio>
    <m-radio label="22222222">22222222</m-radio>
  </m-radio-group>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import { Item } from "../../utils/types";

export default defineComponent({
  setup() {
    const items = ref<Item[]>([
      {
        id: "1",
        label: "苹果",
        disabled: false,
        checked: "uncheck",
      },
      {
        id: "1",
        label: "香蕉",
        disabled: false,
        checked: "uncheck",
      },
    ]);

    const radio = ref("111111");

    return { items, radio };
  },
});
</script>