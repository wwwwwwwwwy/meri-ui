<template>
  <div>
    <m-transfer></m-transfer>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';

export default defineComponent({
  setup() {
    const list = ref([
      {
        id: 1,
        name: 11
      },
      {
        id: 1,
        name: 22
      },
      {
        id: 1,
        name: 33
      }
    ]);

    const value = ref(true)

    const clickItem = (value: any) => console.log(value);

    return { list, clickItem, value };
  }
});
</script>

<style lang="less" scoped>
.appmain {
	padding: 50px 100px;
}
</style>
