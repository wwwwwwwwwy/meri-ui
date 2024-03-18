<!--
 * @FilePath: search.vue
 * @Author: zhangjiaqi
 * @Date: 2024-01-29 10:18:29
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2024-03-18 14:39:58
 * Copyright: 2024 xxxTech CO.,LTD. All Rights Reserved.
 * @Descripttion: 
-->
<template>
  <div style="display: flex;width: 100%;justify-content: space-around;">
    <m-search
      @change="handleChange"
      immediate
      type="enter"
    > </m-search>
    <m-search
      @change="handleChange"
      type="enter"
      :border="false"
    > </m-search>
  </div>
</template>



<script setup>
const handleChange = val => {
	console.log(val)
}
</script>
