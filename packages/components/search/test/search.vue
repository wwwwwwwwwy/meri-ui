<!--
 * @FilePath: search.vue
 * @Author: zhangjiaqi
 * @Date: 2024-01-29 10:18:29
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2024-07-10 14:56:25
 * Copyright: 2024 xxxTech CO.,LTD. All Rights Reserved.
 * @Descripttion: 
-->
<template>
  <div style="display: flex;width: 100%;justify-content: space-around;">
    <m-search
      @change="handleChange"
      @clear="clear"
      ref="search"
      v-model="test"
      immediate
      type="enter"
    > </m-search>
    <m-button @click="clearContent">清空</m-button>
    <m-search
      @change="handleChange"
      type="enter"
      :border="false"
      disabled
    > </m-search>
  </div>
</template>



<script setup>
import {ref} from 'vue'
const test = ref(32323)
const handleChange = val => {
	console.log(val)
}

const search = ref('search')
const clear = (value,type) => {
  console.log(111111111111,value,type);
}
const clearContent = () => {
  search.value.clearInp()
}
</script>
