<template>
  <m-button @click="leftTop">左上</m-button>
  <m-button @click="info"> 左下</m-button>
  <m-button @click="rightTop"> 右上</m-button>
  <m-button @click="info"> 右下</m-button>
  <m-button @click="info"> 上</m-button>
  <m-button @click="info"> 下</m-button>
</template>

<script lang="ts" setup>
import notify from "../index";


const info = (item: object, i: number) => {
  // notify.info()
}
const leftTop = (item: object, i: number) => {
  notify.info(
      {
        position: "left-top",
        title: "自定义位置",
        message: "右上角弹出的消息",
      }
  )
}
const rightTop = (item: object, i: number) => {
  notify.info(
      {
        position: "right-top",
        title: "自定义位置",
        message: "右上角弹出的消息",
      }
  )
}

</script>
