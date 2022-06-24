<template>
  <m-button @click="an"> 信息</m-button>
</template>

<script lang="ts" setup>
import notification from "../index";
import {reactive} from "vue";


const an = (item: object, i: number) => {
  notification.info({
    title: "信息",
    message: "信息提示",
    duration: 0,
    onClose: () => {
      console.log(1);
    }
  })
}

</script>
