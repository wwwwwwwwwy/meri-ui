<template>
  <m-button @click="createLoading">加载</m-button>

  <!--  -->
  <!--  <m-illustration :title="'1212121'" size="small" type="pageLoadFailure" content="121212121212">-->
  <!--    <template #footer>-->
  <!--      <m-button type="primary">topRight</m-button>-->
  <!--    </template>-->
  <!--  </m-illustration>-->
  <div v-loading="load" style="width: 500px;height: 500px;border: 1px solid green; margin: 50px auto"></div>
</template>


<script lang="ts">
import {defineComponent, ref} from "vue";
import loading from "../index";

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

    const load = ref(true)

    return {
      createLoading,
      load

    }

  },
});
</script>
