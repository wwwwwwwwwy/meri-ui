<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<m-table :checkbox="true" :setting="true" :columns="list"></m-table>
</template>


<script lang="ts">
import { defineComponent, ref } from 'vue'
import { MTable } from '../packages/components'
export default defineComponent({
	components: {
		MTable
	},
	setup() {
		const list = ref([
			{
				id: 1,
				title: 1,
				dataIndex:"dataIndex",
				align:'right',
				children: [
					{
						id: 1,
						title: 11,
						dataIndex:"dataIndex",
						children: [
							{
								id: 1,
								title: 111,
								dataIndex:"dataIndex",
							},
							{
								id: 1,
								dataIndex:"dataIndex",
								title: 112
							}
						]
					},
					{
						id: 1,
						dataIndex:"dataIndex",
						title: 12
					}
				]
			},
			{
				id: 1,
				dataIndex:"dataIndex",
				title: 2
			},
			{
				id: 1,
				dataIndex:"dataIndex",
				title: 3,
				children: [
					{
						id: 1,
						dataIndex:"dataIndex",
						title: 331
					},
					{
						id: 1,
						dataIndex:"dataIndex",
						title: 332
					}
				]
			}
		])

		return { list }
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
