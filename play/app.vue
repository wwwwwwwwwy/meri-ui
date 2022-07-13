<template>
  <div>
    正常
    <m-input-number controls="normal" v-model="dataVal"></m-input-number>
    两侧icon带边框
    <m-input-number  controls="operator" :precision='2' :defaultValue="18" :max="20" :min="18" v-model="dataVal"></m-input-number>
    <!-- <m-input-number controls="arrow" ></m-input-number> -->

     两侧icon
     <m-input-number controls="operatorIcon" width='146px' :min="18" v-model:modelValue="dataVal"></m-input-number>


    右侧button
     <m-input-number :prefix='"123"' controls="rightButton" v-model="dataVal">
       <template #suffix>
        元
      </template>
     </m-input-number>
  </div>








</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  setup() {
    const list = ref([
      {
        id: 1,
        name: 11,
      },
      {
        id: 1,
        name: 22,
      },
      {
        id: 1,
        name: 33,
      },
    ]);
    const dataVal = ref(Number(0))

    const clickItem = (...argu: any) => console.log(argu);

    return { list, clickItem ,dataVal};
  },
});
</script>
