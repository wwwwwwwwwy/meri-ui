<template>
	<div class="abc">
		<MMonthDayPicker v-model="data" @change="change"></MMonthDayPicker>
	</div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const data = ref('')
const change = value => {
	console.log(value)
}
</script>
<style lang="less" scoped>
.abc {
	height: 80vh;
	display: flex;
	align-items: center;
	justify-content: center;
}
</style>
