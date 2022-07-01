<template>
  <m-button @click="info(v)" v-for="(v,i) in data">{{ v.title }}</m-button>
  <m-button @click="destroyAll">清空</m-button>
</template>

<script lang="ts" setup>
import notify from "../index";
import {reactive} from "vue";

const data = reactive([
  {
    title: "默认",
    position: "right-top",
  },
  {
    position: "left-top",
    title: "左上",
  },
  {
    position: "left-bottom",
    title: "左下",

  },
  {
    position: "right-top",
    title: "右上",

  },
  {
    position: "right-bottom",
    title: "右下",

  },
  {
    position: "top",
    title: "上",
  },
  {
    position: "bottom",
    title: "下",
  },
  {
    title: "无",
  },
]);


const info = (item: any) => {
  notify.info(item);
  // notify.info({
  // });
}
const destroyAll = (item: any) => {
  // notify.destroyAll();
  // notify.info({
  // });
}

</script>

