<template>
  <div>
    <m-banner message='警告提示文本警告提示文本警告提示文本警告提示文本,警告提示文本警告提示文本警告提示文本警告提示文本警告提示文本警告提示文本警告提示文本警告提示文本' type='error' :closable='true' @close="success" v-model:isShow="isShow" >
      <span style="backgroud:yellow">dddddd</span>
    </m-banner>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  setup() {
    const isShow = ref(true);
    const success = () => {
      console.log("nimamma");
    };
    const clickItem = (...argu: any) => console.log(argu);

    return { clickItem, success,isShow };
  },
});
</script>
