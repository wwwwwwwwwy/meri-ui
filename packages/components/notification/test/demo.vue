<template>
  <div>
    <!-- <m-button @click="info(v)" v-for="(v,i) in data">{{ v.title }}</m-button>
    <m-button @click="destroyAll">清空</m-button> -->

    <m-button @click="info(v)" v-for="(v,index) in data" :key="index">{{ v.title }}</m-button>
    <m-button @click="destroyAll">清空</m-button>
  </div>
  
</template>

<script lang="ts" setup>
import Notification from "../index";
import {reactive} from "vue";

const data = reactive([
  {
    position: "topLeft",
    title: "上左",
    content: "策略内容已成功刷新，请查收"
  },
  {
    title: "上右",
    position: "topRight",
    content: "策略内容已成功刷新，请查收"
  },
  {
    position: "bottomLeft",
    title: "下左",
    content: "策略内容已成功刷新，请查收"

  },
  {
    position: "bottomRight",
    title: "上右",
    content: "策略内容已成功刷新，请查收"

  },
  {
    title: "默认位置",
  },
]);


const info = (item: any) => {
  Notification.info({
    ...item,
    onClose: (e: any, index: number) => {
      console.log("close");
    },
    onClick: (e: any, index: number) => {
      console.log("click");
    },
  });
}
const destroyAll = (item: any) => {
  Notification.destroyAll();
}

</script>

