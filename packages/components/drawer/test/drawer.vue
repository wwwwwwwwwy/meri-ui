<template>
  <m-button type="primary" @click="openDrawer">打开抽屉</m-button>
  <m-drawer :show='drawerStatus' @close="closeDrawer" width='360px' shadowClick={true} shadow={true} footNotFixed={true}>
    <template #title>
        标题111
        <!-- <m-button type="default" size="small">默认按钮</m-button> -->
    </template>
    <template #content>
        <div style="font-size: 20px;width: 500px; padding: 16px">
          标题111
        </div>
    </template>
    <template #handle>
        <m-button type="primary" size="medium" >主要按钮</m-button>
        <m-button type="default" size="medium">主要按钮</m-button>
    </template>
  </m-drawer>



  <m-button type="primary" @click="openDrawer2">打开抽屉2</m-button>

  <m-drawer :show='drawerStatus2' @close="closeDrawer2" width='360px' shadowClick={true} shadow={true}>
    <template #title>
        标题222
        <!-- <m-button type="default" size="small">默认按钮</m-button> -->
    </template>
    <template #content>
        <div style="font-size: 20px;width: 500px; padding: 16px">
          标题222
        </div>
    </template>
    <template #handle>
        <m-button type="primary" size="medium" >主要按钮</m-button>
        <m-button type="default" size="medium">主要按钮</m-button>
    </template>
  </m-drawer>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import Drawer from "../index";

export default defineComponent({
  components: {Drawer},
  setup() {
    const drawerStatus = ref<boolean>(false)
    const drawerStatus2 = ref<boolean>(false)
    const openDrawer =()=>{
      drawerStatus.value = true
    };
    const closeDrawer = () =>{
      drawerStatus.value = false
    }
    
    const openDrawer2 =()=>{
      drawerStatus2.value = true
    };
    const closeDrawer2 = () =>{
      drawerStatus2.value = false
    }
    return {openDrawer, drawerStatus, closeDrawer, openDrawer2, closeDrawer2, drawerStatus2}
  },
});
</script>
