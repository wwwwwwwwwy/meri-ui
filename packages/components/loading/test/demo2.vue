<template>
  <!--  <m-button v-loading:options.fullscreen="load" @click="loadFun">指令方式</m-button>-->
  <!--  <m-button @click="createLoading">服务方式</m-button>-->

  <div style="display:flex;width: 100%;justify-content: space-between">
    <div class="test1" style="width: 38%;height: 300px;border: 1px solid #999"></div>
    <div class="test2" style="width: 38%;height: 300px;border: 1px solid #999"></div>
  </div>
</template>


<script lang="ts">
import {defineComponent, nextTick, ref} from "vue";
import loading from "../index";

export default defineComponent({
  setup() {
    nextTick(() => {
      loading.service({
        target: ".test1",
      })
      loading.service({
        target: ".test2",
        icon: "ball",
        reload: () => {
          window.location.reload();
        },
      })
    })
  },
});
</script>
