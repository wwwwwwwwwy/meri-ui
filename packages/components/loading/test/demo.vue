<template>
  <m-button @click="bar(true)">有进度条</m-button>
  <m-button @click="bar(false)">无进度条</m-button>
  <m-button @click="fail()">加载失败</m-button>

</template>


<script lang="ts">
import {defineComponent, inject, ref} from "vue";
import loading from "../index";

export default defineComponent({
  setup() {
    function bar(b: boolean) {
      const l = loading.service({
        progressBar: b,
      })

      setTimeout(() => {
        l.destroy();
      }, 1000)
    }

    function fail() {
      const l = loading.service({
        background: "rgba(255, 255, 255, 0.8)",
        duration: 3,
        loadButton: () => {
          l.reload();

          setTimeout(() => {
            l.destroy();
          }, 2000)
        }
      })
    }

    return {
      bar,
      fail
    }

  },
});
</script>
