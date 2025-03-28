<!--
 * @Author: qiaoyingchun yilia_qiaoyingchun@163.com
 * @Date: 2022-07-27 16:50:08
 * @LastEditors: qiaoyingchun yilia_qiaoyingchun@163.com
 * @LastEditTime: 2025-03-27 11:20:51
 * @FilePath: \meri-ui\packages\components\breadcrumb\test\separator.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <m-breadcrumb separator-icon="IconMeriComponentChevronUp" @change="change" :data="data"/>
  <br/>
  <m-breadcrumb separator="/" @change="change" :data="data"/>
</template>

<script lang="ts" setup>
import {reactive} from "vue";

const data = reactive([
  {
    name: "全部",
    url: "/"
  },
  {
    name: "强电专业",
    url: "/"
  },
  {
    name: "变配电系统超长超长超长超长超长超长超长超长超长",
    url: "/"
  },
  {
    name: "配电箱",
    url: "/"
  }
]);


const change = (item: object, i: number) => {
  console.log(item, i);
}

</script>
