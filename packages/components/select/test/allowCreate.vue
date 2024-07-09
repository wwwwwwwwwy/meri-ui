<template>
	<div class="select">
		<div class="">
			<span>多选</span>
			<m-select-create
				v-model="select"
				:options="options"
				:autoCreateOption="false"
				repeat
				@change="change"
				@createSelect="createSelect"
			/>
		</div>
		<div class="">
			<span>单选，触发器搜索</span>
			<m-select-create v-model="select1" :options="options" :multiple="false" />
		</div>
		<div class="">
			<span>单选，下拉框内搜索</span>
			<m-select-create v-model="select2" :options="options" :multiple="false" panelHeader />
		</div>
		<div class="">
			<span>tab类型</span>
			<m-select-create v-model="select3" option-type-tab :tab-data-and-options="items" :multiple="false" />
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const select = ref([])
const select1 = ref(7)
const select2 = ref(6)
const select3 = ref('')
const options = ref([
	{ id: 1, name: '11111111111111111111111111111' },
	{ id: 2, name: '2222222222222222222' },
	{ id: 3, name: '33333333333333333' },
	{ id: 4, name: '3444444444444444' },
	{ id: 5, name: '5555555555' },
	{ id: 6, name: '666666666' },
	{ id: 7, name: '7' },
	{ id: 8, name: '8' },
	{ id: 9, name: '9' },
	{ id: 10, name: '10' },
	{ id: 11, name: '11' }
])
const items = ref<any[]>([
	{
		id: '1',
		name: '指标',
		disabled: false,
		options: options.value
	},
	{
		id: '2',
		name: '运算符号',
		disabled: false,
		options: [
			{
				id: '+',
				name: '+'
			},
			{
				id: '-',
				name: '-'
			},
			{
				id: 'x',
				name: 'x'
			},
			{
				id: '÷',
				name: '÷'
			},
			{
				id: '(',
				name: '('
			},
			{
				id: ')',
				name: ')'
			}
		]
	}
])
const change = (data, val) => {
	console.log(data)
	console.log(val)
}
const createSelect = (data: { id: number; name: string }) => {
	console.log(1111)
	options.value.push(data)
}
</script>

<style lang="less" scoped>
.select {
	display: flex;
	& > div {
		display: flex;
		flex-direction: column;
		margin-right: 100px;
	}
}
</style>
