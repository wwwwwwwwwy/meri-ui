<template>
  <m-input v-model="value">
    <template #prefix> http:// </template>
  </m-input>

  <m-input v-model="value">
    <template #suffix> .com </template>
  </m-input>

  <m-input v-model="value">
    <template #prefix> http:// </template>

    <template #suffix> .com </template>
  </m-input>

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


<style lang="less" scoped>
.icon {
  cursor: pointer;
}
</style>
