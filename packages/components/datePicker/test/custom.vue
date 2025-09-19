<template>
	<m-date-picker v-model="selectValue" :itemMapHandle="itemMapHandle"></m-date-picker>
</template>

<script setup>
import { ref } from 'vue'
const selectValue = ref('')
const itemMapHandle = (item) => {
	if (item.timeStr.includes('4')) {
		item.disabled = true
		item.disabledTips = '自定义禁用提示'
		item.classNames = ['custom-class-data-picker']
	}
	return item
}
</script>
<style lang="less">
.date-picker-popup table td .date-node.node-disabled.custom-class-data-picker {
	background-color: red;
	.date-node__text{
		color: #fff;
	}
}
</style>
