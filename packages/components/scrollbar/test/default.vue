<template>
	<m-scrollbar height="400px">
    <m-list-skeleton v-for="i in 10"/>
		<!-- <div class="scrollbar-demo-item" :style="{ width: width + 'px', height: height + 'px' }"></div> -->
	</m-scrollbar>
  <m-button @click="add">增加高度宽度</m-button>
  <m-button @click="del">减少高度宽度</m-button>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const width = ref(400)
const height = ref(350)
const add = () => {
  width.value += 50;
  height.value += 50;
}
const del = () => {
  width.value -= 50;
  height.value -= 50;
}
</script>
<style lang="less" scoped>
.m-scrollbar {
	border: 1px solid;
  width: 400px;
  padding: 10px;
}
.scrollbar-demo-item {

	background: burlywood;
	color: #fff;
}
</style>
