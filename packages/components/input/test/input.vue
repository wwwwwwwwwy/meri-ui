<template>
  <m-input  :clearable="true" v-model="value"> </m-input>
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
