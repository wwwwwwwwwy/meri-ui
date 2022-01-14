<template>
  <!-- <m-select-header :showSearch="false"></m-select-header>

  <m-select-header :showSearch="true"></m-select-header>

  <m-select-header :showSearch="true" :open="true"></m-select-header> -->
  <m-select-header :showSearch="true"></m-select-header>

  <m-select-header :showSearch="false"></m-select-header>

  <m-select-header
    :showSearch="true"
    v-model:open="open"
    :errorMessage="'123456'"
  ></m-select-header>

  <m-select-header
    :showSearch="true"
    v-model:open="open"
    :disabled="true"
    :errorMessage="'123456'"
  ></m-select-header>
  {{ open }}
</template>


<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  setup() {
    const open = ref(false);

    return { open };
  },
});
</script>
