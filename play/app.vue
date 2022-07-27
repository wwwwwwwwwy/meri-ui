<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<m-table :checkbox="true" :setting="true" :columns="list" :dataSource="data"></m-table>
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
					9: `9-${index}`
				}
			})
		)

		const list = ref([
			{
				id: 0,
				dataIndex: '0',
				title: 0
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
