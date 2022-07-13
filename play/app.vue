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








  <m-button type="primary" size="large" loading @click="clickItem">主要按钮</m-button>
  <m-button type="primary" size="large" disabled>主要按钮</m-button>
  <m-button type="primary" size="large" @click="clickItem">主要按钮</m-button>
  <m-button type="primary" size="medium">主要按钮</m-button>
  <m-button type="primary" size="small">主要按钮</m-button>
  <br />
  <br />
  <m-button type="default" size="large" loading>默认按钮</m-button>
  <m-button type="default" size="large" disabled>默认按钮</m-button>
  <m-button type="default" size="large">默认按钮</m-button>
  <m-button type="default" size="medium">默认按钮</m-button>
  <m-button type="default" size="small">默认按钮</m-button>
  <br />
  <br />
  <m-button type="danger" size="large" loading>警示按钮</m-button>
  <m-button type="danger" size="large" disabled>警示按钮</m-button>
  <m-button type="danger" size="large">警示按钮</m-button>
  <m-button type="danger" size="medium">警示按钮</m-button>
  <m-button type="danger" size="small">警示按钮</m-button>
  <br />
  <br />
  <m-button type="text" size="large" disabled >文字按钮</m-button>
  <m-button type="text" size="large"  >文字按钮</m-button>
  <m-button type="text" size="medium">文字按钮</m-button>
  <m-button type="text" size="small">文字按钮</m-button>
  <br />
  <br />
  <m-button type="link" size="large" disabled>链接按钮</m-button>
  <m-button type="link" size="large" >链接按钮</m-button>
  <m-button type="link" size="medium" >链接按钮</m-button>
  <m-button type="link" size="small" >链接按钮</m-button>
  <br />
  <br />
  <m-button type="icon" icon="IconDelete" disabled size="large">图标按钮</m-button>
  <m-button type="icon" icon="IconDelete" size="large">图标按钮</m-button>
  <m-button type="icon" icon="IconDelete" size="medium">图标按钮</m-button>
  <m-button type="icon" icon="IconDelete" size="small">图标按钮</m-button>
  <br />
  <br />
  <m-button type="icon" icon-bg icon="IconDelete" disabled size="large">图标按钮</m-button>
  <m-button type="icon" icon-bg icon="IconDelete" size="large">图标按钮</m-button>
  <m-button type="icon" icon-bg icon="IconDelete" size="medium">图标按钮</m-button>
  <m-button type="icon" icon-bg icon="IconDelete" size="small">图标按钮</m-button>
  <br />
  <br />
  <m-button type="text" disabled><m-icon type="IconDelete" size="large"></m-icon>图标按钮</m-button>
  <m-button type="text" ><m-icon type="IconDelete" size="large"></m-icon>图标按钮</m-button>
  <m-button type="text"><m-icon type="IconDelete" size="medium"></m-icon>图标按钮</m-button>
  <m-button type="text">图标按钮<m-icon type="IconDelete" size="medium"></m-icon></m-button>
  <m-button type="text"><m-icon type="IconDelete" size="small"></m-icon>图标按钮</m-button>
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
