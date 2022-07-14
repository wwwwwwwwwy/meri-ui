<template>
  <div>
    <m-imageUpload :limit='2' :multiple='true' host='http://120.53.206.130/api' action='http://120.53.206.130/api/upload/fms' accepts=".gjf,.jpeg,.jpe,.jpg,.png" ></m-imageUpload>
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
