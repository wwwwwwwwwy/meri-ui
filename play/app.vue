<template>
	<div class="aaaa">
		<div style="height: 200px;background-color: aqua;"></div>
		<div class="cccc">
			<m-tips content="1111" trigger="manually" :isOpen="isOpen" :scrollHide="false">
				<div  @click="isOpen = !isOpen">123123</div>
			</m-tips>
		</div>
		<div style="height: 600px;background-color: red;"> </div>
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
