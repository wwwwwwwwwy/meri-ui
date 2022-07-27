<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<m-table :checkbox="true" :setting="false" :columns="list" :dataSource="data"></m-table>
</template>


<script lang="ts">
import { defineComponent, ref } from 'vue'
import _ from 'lodash'
import { MTable } from '../packages/components'
export default defineComponent({
	components: {
		MTable
	},
	setup() {
		const data = ref(
			_.range(10).map(index => {
				return {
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
					children: _.range(4).map(i => ({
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
				fixed: true
			},
			{
				id: 1,
				title: 1,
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
								title: 111,
								dataIndex: '3'
							},
							{
								id: 1,
								dataIndex: '4',
								title: 112
							}
						]
					},
					{
						id: 1,
						dataIndex: '5',
						title: 12
					}
				]
			},
			{
				id: 1,
				dataIndex: '6',
				title: 2
			},
			{
				id: 1,
				dataIndex: '7',
				title: 3,
				fixed: 'right',
				children: [
					{
						id: 1,
						dataIndex: '8',
						title: 331
					},
					{
						id: 1,
						dataIndex: '9',
						title: 332
					}
				]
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
			},
			{
				id: 1,
				dataIndex: '16',
				title: 16
			},
			{
				id: 1,
				dataIndex: '17',
				title: 17
			},
			{
				id: 1,
				dataIndex: '18',
				title: 18
			},
			{
				id: 1,
				dataIndex: '19',
				title: 19
			}
		])

		return { list, data }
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
