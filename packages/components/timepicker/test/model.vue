<template>
  <m-radio v-model="value">radio</m-radio>
  <m-radio v-model="value">radio1</m-radio>
</template>


<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  setup() {
    const value = ref('uncheck');
    return { value };
  },
});
</script>
