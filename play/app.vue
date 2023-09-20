<template>
	<div>
		<MMonthDayPicker v-model="data" />
	</div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const data = ref('')
</script>
<style lang="less" scoped></style>
