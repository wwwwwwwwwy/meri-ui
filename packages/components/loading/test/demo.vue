<template>
  <m-button @click="createLoading">加载</m-button>

<!--  -->
<!--  <m-illustration :title="'1212121'" size="small" type="pageLoadFailure" content="121212121212">-->
<!--    <template #footer>-->
<!--      <m-button type="primary">topRight</m-button>-->
<!--    </template>-->
<!--  </m-illustration>-->

</template>


<script lang="ts">
import {defineComponent, ref} from "vue";
import loading from "../index";
import service from "../src/service";

export default defineComponent({
  setup() {

    function createLoading() {

      const l = loading.service({
        fullscreen: true,
        // progressBar: true,

      })

      setTimeout(() => {
        // l.destroy();
      }, 3000)

    }

    return {
      createLoading
    }

  },
});
</script>
