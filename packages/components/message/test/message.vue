<template>
  <m-button type="primary" @click="success">success</m-button>
  <m-button type="error" @click="error">error</m-button>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { $Message } from "../../components";

export default defineComponent({
  setup() {
    const success = () => {
      $Message.success("success");
    };

    const error = () => {
      $Message.error("error");
    };

    return { success, error };
  },
});
</script>
