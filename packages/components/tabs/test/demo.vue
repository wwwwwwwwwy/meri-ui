<template>
  <m-tabs :items="items" v-model="on"></m-tabs>
</template>


<script lang="ts">
import { defineComponent, ref } from "vue";
import { range } from "lodash";
import { Item } from "../../utils/types";

export default defineComponent({
  setup() {
    const items = ref<Item[]>(
      range(3).map((i) => ({
        id: i.toString(),
        name: `选项${i}`,
        disabled: i === 2,
      }))
    );

    const on = ref("0");

    return { items, on };
  },
});
</script>
