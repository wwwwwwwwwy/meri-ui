<template>
	<div class="select">
			<m-select
				v-model="selectValue"
				:options="list"
				mode="tags"
				:maxTagCount="2"
				:maxTagWidth="78"
				multiple
				clearable
				searchable
        allow-create
			>
			</m-select>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { testList } from './test'
const selectValue = ref()
const list = ref(testList)
</script>

<style lang="less" scoped>
.select {
	display: flex;
	justify-content: space-between;
	font-size: var(--font-m);
	& > section {
		margin-right: 20px;
		> div {
			margin-bottom: 5px;
		}
	}
}
</style>
