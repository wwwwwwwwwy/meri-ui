<template>
  <m-button @click="loadFun">指令方式</m-button>
  <m-button @click="createLoading()">服务方式</m-button>
  <m-button @click="bar(false)">进度条</m-button>
  <div
      v-loading="load"
      style="width: 100%;height: 500px;border: 1px saddlebrown solid"
  ></div>

</template>


<script lang="ts">
import {defineComponent, inject, ref} from "vue";
import loading from "../index";

export default defineComponent({
  setup() {
    const load = ref(false)

    function createLoading() {
      const l = loading.service({
        fullscreen: true,
        loadButton: () => {
          l.reload();

          setTimeout(() => {
            l.destroy();
          }, 5000)
        }
      })
    }


    function bar() {
      const l = loading.service({
        fullscreen: true,
        progressBar: true,
        duration: 500,

        loadButton: () => {
          l.reload();
          setTimeout(() => {
            l.destroy();
          }, 3000)
        }
      })


    }

    function loadFun() {
      load.value = true;

      setTimeout(() => {
        load.value = false;
      }, 3000)

    }
    loadFun()


    return {
      createLoading,
      loadFun,
      load,
      bar
    }

  },
});
</script>
