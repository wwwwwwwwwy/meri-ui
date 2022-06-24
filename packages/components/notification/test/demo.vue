<template>
  <m-button @click="an"> 信息</m-button>
</template>

<script lang="ts" setup>
import notification from "../index";
import {reactive} from "vue";


const an = (item: object, i: number) => {

  notification.info()
}

</script>
