<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<m-table :columns="list"></m-table>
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
				children: [
					{
						id: 1,
						title: 11,
						children: [
							{
								id: 1,
								title: 111
							},
							{
								id: 1,
								title: 112
							}
						]
					},
					{
						id: 1,
						title: 12
					}
				]
			},
			{
				id: 1,
				title: 22
			},
			{
				id: 1,
				title: 33,
				children: [
					{
						id: 1,
						title: 331
					},
					{
						id: 1,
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
