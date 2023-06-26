<template>
	<m-scrollbar height="300px">
    <m-list-skeleton v-for="i in number"/>
	</m-scrollbar>
  <m-button @click="add">+</m-button>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const number = ref(1)
const add = () => {
  number.value += 1;
}
</script>
<style lang="less" scoped>
.m-scrollbar {
  width: 100%;
  .m-list-skeleton + .m-list-skeleton {
    margin-top: 20px;
  }
}
.scrollbar-demo-item {

	background: burlywood;
	color: #fff;
}
</style>
