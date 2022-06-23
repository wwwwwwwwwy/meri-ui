<template>
  <div>
    <m-button @click="an">notification</m-button>
  </div>
</template>

<script lang="ts">
import {defineComponent, ref} from "vue";
import notification from "../packages/components/notification";

export default defineComponent({
  setup() {
    const an = () => {

      // notification

    }

    return {an};
  },
});
</script>
