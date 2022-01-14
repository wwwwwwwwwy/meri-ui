<template>
  <m-input :placeholder="'请输入'" :prefix-icon="'loadding'" :suffixIcon="'delete'" v-model="value"> </m-input>
  value:{{ value }}
</template>



<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  setup() {
    const value = ref("");
    return { value };
  },
});
</script>
