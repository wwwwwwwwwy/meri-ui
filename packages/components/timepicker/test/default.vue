<!--
 * @FilePath: default.vue
 * @Author: zhangjiaqi
 * @Date: 2022-08-04 16:50:11
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2023-03-15 11:17:55
 * Copyright: 2022 xxxTech CO.,LTD. All Rights Reserved.
 * @Descripttion: 
-->
<template>
   <p>errorText</p>
  <m-time-picker width="100" v-model="testTime3" hideClear errorText="超时了" @change="change" @clearTime="clearTime" format="s" scopeTime="02-20"></m-time-picker>

  <p>placeholder</p>
  <m-time-picker v-model="testTime3" placeholder="请选择" format="s" scopeTime="02-20"></m-time-picker>

  <p>disabled</p>
  <m-time-picker v-model="testTime3" disabled  disabledTipsText="禁用"  format="s" scopeTime="02-20"></m-time-picker>
</template>
<script lang="ts">
  import { 
    defineComponent,
    reactive,
    ref,
    watch
  } from 'vue';

  export default defineComponent({
    setup() {
      const testTime3 = ref('04')
     const change = (v) => {
      console.log(v);
      
     }
     const clearTime = (v) => {
      console.log(testTime3.value);
      
     }
      return {
        testTime3,
        change,
        clearTime
      };
    }
  });
</script>

<style lang="less" scoped>
  .content {
    display: flex;
    padding: 30px;
  }
</style>