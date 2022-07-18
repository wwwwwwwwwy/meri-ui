<template>
  <m-input v-model="value">
    <template #prepend> http:// </template>
  </m-input>

  <m-input v-model="value">
    <template #append> .com </template>
  </m-input>

  <m-input v-model="value" >
    <template #prepend> http:// </template>
    <template #append> .com </template>
  </m-input>

  <m-input v-model="value" >
    <template #prepend>
      <m-dropdown type="text" :items="list">dd前缀</m-dropdown>
    </template>
  </m-input>

  <m-input v-model="value">
    <template #append>
      <m-dropdown type="text" :items="list">dd前缀</m-dropdown>
    </template>
  </m-input>
  value:{{ value }}
</template>



<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  setup() {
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
    const value = ref("");
    return { value,list };
  },
});
</script>


<style lang="less" scoped>
.icon {
  cursor: pointer;
}
</style>
