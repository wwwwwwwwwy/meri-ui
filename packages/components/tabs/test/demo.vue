<template>
  <m-tabs :items="items" v-model="on"></m-tabs>
</template>


<script lang="ts">
import {defineComponent, ref} from "vue";
import {range} from "lodash";
import {Item} from "../../utils/types";

export default defineComponent({
  setup() {
    const items = ref<any[]>([
      {
        id: "1",
        name: `单选按钮`,
        disabled: false,
      },
      {
        id: "2",
        name: `单选按钮`,
        disabled: false,
      },
      {
        id: "3",
        name: `单选按钮`,
        disabled: false,
      },
      {
        id: "4",
        name: `单选按钮`,
        disabled: false,
        tip: 4,
      },
      {
        id: "5",
        name: `单选按钮`,
        disabled: true,
      },
    ]);

    const on = ref("2");

    return {items, on};
  },
});
</script>
