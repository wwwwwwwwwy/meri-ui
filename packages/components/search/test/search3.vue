<!--
 * @FilePath: search3.vue
 * @Author: zhangjiaqi
 * @Date: 2022-07-21 10:32:43
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2024-02-23 11:08:24
 * Copyright: 2024 xxxTech CO.,LTD. All Rights Reserved.
 * @Descripttion: 
-->
<template>
  <div style="display: flex;width: 100%;justify-content: space-around;">
    <m-search
      @change="handleChange"
      width="300"
    />
    <m-search
      width="100"
      height="22"
      type="enter"
      :border="false"
      @change="handleChange"
    />
  </div>
</template>

<script setup>
const handleChange = val => {
	console.log(val)
}
</script>
