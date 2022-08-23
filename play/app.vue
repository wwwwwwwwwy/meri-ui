<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: Devin
 * @LastEditTime: 2022-08-05 18:58:04
-->
<template>
	<div class="content">
		<m-scorllbar>
			<div class="text"></div>
			<div class="text1"></div>
			<div class="text2"></div>
		</m-scorllbar>
	</div>
</template>

<script lang="ts">
import { defineComponent, reactive, ref, watch } from 'vue'

export default defineComponent({
	setup() {}
})
</script>

<style lang="less">
html,
body,
#app,
.content {
  margin: 0;
	height: 100%;
	width: 100%;
}
.content {
	display: flex;
	.text {
		height: 100px;
		background-color: aqua;
	}
  .text1 {
    height: 1600px;
		background-color: #111;
  }
  .text2 {
    height: 100px;
		background-color: bisque;
  }
}
</style>
