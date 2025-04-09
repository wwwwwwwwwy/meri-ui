<!--
 * @Author: qiaoyingchun yilia_qiaoyingchun@163.com
 * @Date: 2025-04-03 15:36:38
 * @LastEditors: qiaoyingchun yilia_qiaoyingchun@163.com
 * @LastEditTime: 2025-04-09 10:41:04
 * @FilePath: \meri-ui\packages\components\breadcrumb\test\demoWidth.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AEstyp
-->
<template>
  <div style="width: 100%">超出个数隐藏：</div>
  <m-breadcrumb @change="change" :data="data.tabData" :itemNum="2" :nameWidth="50" :popWidth="200" />
  <div style="width: 100%">输入自适应宽度：<InputNumber v-model="data.autoWidth"></InputNumber></div>
  <div :style="{width: data.autoWidth+'px'}">
    <m-breadcrumb @change="change" :data="data.tabData" :itemNum="2" :nameWidth="50" :popWidth="200" widthAuto />
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from "vue";
import InputNumber from '../../inputNumber'
const data = reactive(
  {
    tabData: [
      {
        name: "全部",
        url: "/"
      },
      {
        name: "强电专业",
        url: "/"
      },
      {
        name: "变配电系统超长超长超长超长超长超长超长超长超长超长超长超长超长超长变配电系统超长超长超长超长超长超长超长超长超长超长超长超长超长超长",
        url: "/"
      },
      {
        name: "配电箱",
      }
    ],
    autoWidth: 240
  });


const change = (item: object, i: number) => {
  console.log(item, i);
}
</script>
<style lang="less" scoped>
:deep(.m-breadcrumb-item__link) {
  max-width: 100px;
}
</style>
