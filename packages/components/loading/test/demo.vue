<template>
  <m-button v-loading:options.fullscreen="load" @click="loadFun">指令方式</m-button>
  <m-button @click="createLoading(true)">服务方式</m-button>
  <m-button @click="createLoading(false)">进度条</m-button>
</template>


<script lang="ts">
import {defineComponent, ref} from "vue";
import loading from "../index";

export default defineComponent({
  setup() {

    const load = ref(false)

    function createLoading(b: boolean) {
      const l = loading.service({
        fullscreen: true,
        progressBar: !b,
        reload: () => {
          l.reload();

          setTimeout(() => {
            l.destroy();
          }, 5000)
        }
      })

      if (b) {
        setTimeout(() => {
          l.destroy();

        }, 3000)
      }
    }


    function loadFun() {
      load.value = true;

      setTimeout(() => {
        load.value = false;
      }, 3000)

    }

    return {
      createLoading,
      loadFun,
      load
    }

  },
});
</script>
