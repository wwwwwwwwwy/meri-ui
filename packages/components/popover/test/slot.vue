<template>
  <m-popover content="我是提示文字">
    <template #content>
      <m-tag color="#871951">我是提示文字</m-tag>
    </template>
    <m-button>hover</m-button>
  </m-popover>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
export default defineComponent({
  setup() {
    const isOpen = ref<boolean>(false);
    return { isOpen };
  }
});
</script>
