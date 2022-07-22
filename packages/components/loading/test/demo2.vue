<template>
  <div class="test">
    <div class="test1"></div>
    <div v-loading="show" element-loading-lottiename="ball" class="test2"></div>
  </div>
</template>


<script lang="ts">
import {defineComponent, nextTick, ref, render} from "vue";
import loading from "../index";

export default defineComponent({
  setup() {

    const show = ref(false);

    loading.service({
      target: ".test1",
      fullscreen: false,
      duration: 50,
    })
    return {
      show
    }

  },
});
</script>


<style lang="less" scoped>

.test {
  display: flex;
  width: 100%;
  justify-content: space-between;
  flex-wrap: wrap;

  div {
    width: 48%;
    height: 300px;
    border: 1px solid #999;
    margin: 10px;
  }
}

</style>
