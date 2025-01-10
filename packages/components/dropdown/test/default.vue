<template>
	<div>
		<m-dropdown :options="options" :disabled="true" text="Dropdown List" @optionClick="optionClick"> </m-dropdown>&nbsp;
		<m-dropdown type="button" :disabled="true" :options="options" text="Dropdown List" @optionClick="optionClick"> </m-dropdown>
	</div>
	<div>
		<m-dropdown
			:options="options"
			text="Dropdown List"
			type="button"
			trigger="click"
			@change="change"
			@optionClick="optionClick"
			placement="bottom-end"
			v-model="data"
		>
			<m-tips content="包含岗位实例不支持添加" theme="darkTransparent"> <div>123</div> </m-tips>
		</m-dropdown>
		<m-button @click="changeData">修改</m-button>
	</div>
</template>

<script lang="ts">
import { defineComponent, reactive, toRefs } from 'vue'
import { OptionType } from '../src/props'
import { $Message } from '../../message'
export default defineComponent({
	setup() {
		const state = reactive({
			options: [
				{
					label: '他知，大海无量。',
					key: '1'
				},
				{
					label: '流年',
					key: "brown's hotel, london"
				},
				{
					label: '袭月',
					key: 'atlantis nahamas, nassau'
				},
				{
					label: '只有',
					key: 'the beverly hills hotel, los angeles'
				},
				{
					label: '他知，大海无量',
					key: 'marina bay sands2'
				},
				{
					label: '流年',
					key: "brown's hotel, london2"
				},
				{
					label: '袭月',
					key: 'atlantis nahamas, nassau2'
				},
				{
					label: '只有',
					key: 'the beverly hills hotel, los angeles2'
				},
				{
					label: '他知，大海无量',
					key: 'marina bay sands3'
				},
				{
					label: '流年',
					key: "brown's hotel, london23"
				},
				{
					label: '袭月',
					key: 'atlantis nahamas, nassau23'
				},
				{
					label: '只有',
					key: 'the beverly hills hotel, los angeles23'
				},
				{
					label: '他知，大海无量',
					key: 'marina bay sands24'
				},
				{
					label: '流年',
					key: "brown's hotel, london24"
				},
				{
					label: '袭月',
					key: 'atlantis nahamas, nassau24'
				},
				{
					label: '只有',
					key: '2'
				}
			],
			data: '2'
		})
		const arr = [1, 2, 3, 4, 5, 6, 7, 8]

		return {
			...toRefs(state),
			change(data: string, obj: OptionType) {
				$Message.success({ title: obj.label })
			},
			changeData() {
				state.data = '1'
			},
			optionClick() {
				console.log(111111)
			}
		}
	}
})
</script>
