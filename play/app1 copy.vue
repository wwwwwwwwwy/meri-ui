<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<m-table :checkbox="true" :columns="list" v-model:defaultCheckeds="checkeds" :dataSource="data"></m-table>
</template>


<script lang="ts">
import { defineComponent, reactive, ref } from 'vue'
import _ from 'lodash'
import { MTable } from '../packages/components'
export default defineComponent({
	components: {
		MTable
	},
	setup() {
		const data = ref(
			_.range(1).map(index => {
				return {
					id: `id-${index}`,
					0: `0-${index}`,
					1: `1-${index}`,
					2: `2-${index}`,
					3: `3-${index}`,
					4: `4-${index}`,
					5: `5-${index}`,
					6: `6-${index}`,
					7: `7-${index}`,
					8: `8-${index}`,
					9: `9-${index}`,
					11: `11-${index}`,
					12: `12-${index}`,
					13: `13-${index}`,
					14: `14-${index}`,
					15: `15-${index}`,
					16: `16-${index}`,
					17: `17-${index}`,
					18: `18-${index}`,
					19: `19-${index}`,
					children: _.range(2).map(i => ({
						id: `id-1-${i}`,
						0: `a0-${i}`,
						1: `a1-${i}`,
						2: `a2-${i}`,
						3: `a3-${i}`,
						4: `a4-${i}`,
						5: `a5-${i}`,
						6: `a6-${i}`,
						7: `a7-${i}`,
						8: `a8-${i}`,
						9: `a9-${i}`,
						11: `a1-${i}`,
						12: `a2-${i}`,
						13: `a3-${i}`,
						14: `a4-${i}`,
						15: `a5-${i}`,
						16: `a6-${i}`,
						17: `a7-${i}`,
						18: `a8-${i}`,
						19: `a9-${i}`
					}))
				}
			})
		)

		const list = ref([
			{
				id: 0,
				dataIndex: '0',
				title: 0,
				fixed: true,
				minWidth:'50px'
			},
			{
				id: 1,
				title: 111,
				dataIndex: '1',
				align: 'right',
				children: [
					{
						id: 1,
						title: 11,
						dataIndex: '2',
						children: [
							{
								id: 1,
								title: 1,
								dataIndex: '1'
							},
							{
								id: 1,
								dataIndex: '2',
								title: 2
							}
						]
					},
					{
						id: 1,
						dataIndex: '3',
						title: 3
					}
				]
			},
			{
				id: 1,
				dataIndex: '4',
				title: 4
			},
			{
				id: 1,
				dataIndex: '55',
				title: 56,
				fixed: 'right',
				children: [
					{
						id: 1,
						dataIndex: '5',
						fixed: 'right',
						title: 5
					},
					{
						id: 1,
						dataIndex: '6',
						fixed: 'right',
						title: 6
					}
				]
			},
			{
				id: 1,
				dataIndex: '7',
				title: 7
			},
			{
				id: 1,
				dataIndex: '8',
				title: 8
			},
			{
				id: 1,
				dataIndex: '9',
				title: 9
			},
			{
				id: 1,
				dataIndex: '10',
				title: 10
			},
			{
				id: 1,
				dataIndex: '11',
				title: 11
			},
			{
				id: 1,
				dataIndex: '12',
				title: 12
			},
			{
				id: 1,
				dataIndex: '13',
				title: 13
			},
			{
				id: 1,
				dataIndex: '14',
				title: 14
			},
			{
				id: 1,
				dataIndex: '15',
				title: 15
			}
		])

		const checkeds = ref([])

		return { list, data, checkeds }
	}
})
</script>
<style>
html,
body,
#app {
	height: 100%;
	width: 100%;
	margin: 0;
	display: flex;
	justify-content: center;
	align-items: center;
}
* {
	box-sizing: border-box;
}
.aaa {
	width: 200px;
	text-overflow: ellipsis;
	overflow: hidden;
	white-space: nowrap;
}
.ssssss {
	height: 100%;
	width: 100%;
	display: flex;
}
.left {
	flex: 1;
	overflow: auto;
	margin-right: 20px;
}
.left > div {
	height: 200px;
}
.left > div:nth-of-type(even) {
	background-color: bisque;
}
.right {
	flex: 0 0 230px;
}
</style>
