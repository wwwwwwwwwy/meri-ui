<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2022-08-04 16:19:53
-->
<template>
  <!-- <m-transfer :data="transferData.treeData" :linkage="true" @change="handleChange"
    :selectedIds="transferData.selectedIds"></m-transfer> -->
  <!-- <m-tree :data="transferData.treeData"  v-model="transferData.selectedIds" multiple ignoreDisabled ></m-tree> -->
  <div class="content">
    <div>
      <p>初始值</p>
      <m-time-picker v-model="testTime" @change="timechange"></m-time-picker>
    </div>
    <div>
      <p>无初始值</p>
      <m-time-picker v-model="testTime1" @change="timechange1"></m-time-picker>
    </div>
    <div>
      <p>format H</p>
      <m-time-picker v-model="testTime2" currentTime format="h" @change="timechange2"></m-time-picker>
    </div>
     <div>
      <p>format HM</p>
      <m-time-picker v-model="testTime3" format="hm" range @change="timechange3"></m-time-picker>
    </div>
     <div>
      <p>format HMS</p>
      <m-time-picker v-model="testTime4" format="hms" range @change="timechange4"></m-time-picker>
    </div>
    <div>
      <p>禁用</p>
      <m-time-picker disabled></m-time-picker>
    </div>
  </div>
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
      const testTime = ref('01:20:59')
      const testTime2 = ref('')
      const testTime3 = ref('')
      const testTime4 = ref('01:00:09-01:34:12')
      const testTime1 = ref('')
      const timechange = (v: string) => {
        console.log(testTime.value);
        // testTime.value = v
      }
      const timechange1 = (v: string) => {
        console.log(v);
        testTime1.value = v
      }
      const timechange2 = (v: string) => {
        console.log(v);
        testTime2.value = v
      }
      const timechange3 = (v: string) => {
        console.log(v);
        testTime3.value = v
      }
      const timechange4 = (v: string) => {
        console.log(v);
        testTime4.value = v
      }
      return {
        testTime,
        testTime1,
        testTime2,
        testTime3,
        testTime4,
        timechange,
        timechange1,
        timechange2,
        timechange3,timechange4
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
