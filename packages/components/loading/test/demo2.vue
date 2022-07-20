<template>
  <!--  <m-button v-loading:options.fullscreen="load" @click="loadFun">指令方式</m-button>-->
  <!--  <m-button @click="createLoading">服务方式</m-button>-->

  <div style="display:flex;width: 100%;justify-content: space-between">
    <div class="test1" style="width: 49%;height: 300px;background-color: #999"></div>
    <div class="test2" style="width: 49%;height: 300px;border: 1px solid #999"></div>
<!--    <div class="test3" v-loading="true" style="width: 49%;height: 300px;border: 1px solid #999"></div>-->
  </div>
</template>


<script lang="ts">
import {defineComponent, nextTick, ref, render} from "vue";
import loading from "../index";

export default defineComponent({
  setup() {
    const a = loading.service({
      target: ".test1",
      fullscreen: false,
    })


    const l = loading.service({
      target: ".test2",
      fullscreen: false,
      lottieName: "ball",
      duration: 500,
      loadButton: () => {
        // window.location.reload();
      },
    })

    setTimeout(() => {
      // a.destroy();
    }, 4500)

    setTimeout(() => {
      // l.destroy();
    }, 3000)
  },
});
</script>
