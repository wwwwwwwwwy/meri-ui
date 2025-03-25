<template>
  <m-breadcrumb  @change="change" :data="data" v-model="breadId"  :itemNum="5"/>
  <m-button @click="clickBtn">添加面包屑{{ breadId }}</m-button>
</template>

<script lang="ts" setup>
import {reactive, ref} from "vue";

const data = reactive([
  {
    name: "全部水水水水水水水水水水水水水水水水水水水",
    url: "/",
    id: '0'
  },
  {
    name: "强电专业sssssssssssssssssss",
    url: "/",
    id: '2'
  },
  {
    name: "变配电系统",
    url: "/",
    id: '3'
  },
]);
const breadId = ref('0')
const clickBtn = () => {
  data.push({
    name: "变配电系统我热热热热热呃呃呃呃呃呃呃呃呃呃呃呃呃"+(data.length),
    url: "/",
    id: `${data.length}`
  })
  console.log(data)
}
const change = (item: object, i: number) => {
  console.log(item, i);
  breadId.value = item?.id
}

</script>
