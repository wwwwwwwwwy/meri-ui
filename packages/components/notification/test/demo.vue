<template>
  <m-button @click="info(v)" v-for="(v,i) in data">{{ v.title }}</m-button>
  <m-button @click="destroyAll">清空</m-button>
</template>

<script lang="ts" setup>
import notify from "../index";
import {reactive} from "vue";

const data = reactive([
  {
    position: "topLeft",
    title: "上左",
  },
  {
    title: "上右",
    position: "topRight",
  },
  {
    position: "bottomLeft",
    title: "下左",

  },
  {
    position: "bottomRight",
    title: "上右",

  },
  {
    title: "无",
  },
]);


const info = (item: any) => {
  notify.info({
    ...item,
    onClose: (e: any, index: number) => {
      console.log("close");
    },

  });
  // notify.info({
  // });
}
const destroyAll = (item: any) => {
  notify.destroyAll();
  // notify.info({
  // });
}

</script>

