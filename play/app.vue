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
