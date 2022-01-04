<template>
  <m-input v-model="value">
    <template #prefixIcon>
      <m-icon type="icon-IconSearch"></m-icon>
    </template>
  </m-input>

  <m-input v-model="value">
    <template #suffixIcon>
      <span class="icon">
        <m-icon type="icon-IconPreview"></m-icon>
      </span>
    </template>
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
