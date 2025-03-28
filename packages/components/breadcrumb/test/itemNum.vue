<!--
 * @Author: qiaoyingchun yilia_qiaoyingchun@163.com
 * @Date: 2022-07-15 11:03:22
 * @LastEditors: qiaoyingchun yilia_qiaoyingchun@163.com
 * @LastEditTime: 2025-03-27 14:49:48
 * @FilePath: \meri-ui\packages\components\breadcrumb\test\itemNum.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <m-breadcrumb  @change="change" :data="data" v-model="breadId" :itemNum="2" />
  <m-button @click="clickBtn">添加面包屑{{ breadId }}</m-button>
</template>

<script lang="ts" setup>
import {reactive, ref} from "vue";

const data = reactive([
  {
    name: "全部",
    url: "/",
    id: '0'
  },{
    name: "变配电系统热",
    url: "/",
    id: '1'
  },{
    name: "变配",
    url: "/",
    id: '2'
  },{
    name: "变配电系统23",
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
}
const change = (item: object, i: number) => {
  console.log(item, i);
  breadId.value = item?.id
}

</script>
