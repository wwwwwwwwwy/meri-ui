<template>
  <m-button type="primary" @click="openDrawer">打开抽屉</m-button>
  <Drawer 
  />
</template>

<script lang="ts">
import { defineComponent } from "vue";
import Drawer from "../index";

export default defineComponent({
  setup() {
    const status = false;
    const openDrawer =()=>{

    };
    return {openDrawer, status}
  },
});
</script>
