<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<div class="aaaa">
		<div class="m-row">
			<div class="m-col-12 m-ellipsis">111111111111111111111111111111111111111111111111111111111111111111111111111111111111111</div>
			<div class="m-col-12">12321</div>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
const isOpen = ref(false);
</script>
<style lang="less" scoped>
.aaaa {
	height: 400px;
	overflow-y: auto;
	background-color: #ccc; ;
}
.cccc {
	overflow-y: auto;
}
</style>
