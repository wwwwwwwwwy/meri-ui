<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<h2>order</h2>
	<div>
		<m-table :columns="list" :dataSource="data" :setting="true" :checkbox="true"></m-table>
	</div>
</template>


<script lang="ts">
import { defineComponent, h, reactive, ref } from 'vue'
import _ from 'lodash'
import { MTable } from '../packages/components'
export default defineComponent({
	components: {
		MTable
	},
	setup() {
		const data = ref(
			_.range(40).map(index => {
				return {
					id: `id-${index}`,
					'0': index,
					'1': 100 - index,
					'2': `占位文字-${index}`,
					'3': `占位文字-${index}`,
					'4': `占位文字-${index}`,
					'5': `占位文字`,
					'6': `占位文字-${index}`,
					'7': `占位文字`,
					'8': `占位文字-${index}`
				}
			})
		)

		let num = 0

		const list = ref([
			{
				dataIndex: (num++).toString(),
				title: `占位标题${num}`
			},
			..._.range(2).map(i => ({
				dataIndex: i.toString(),
				title: `占位标题${i}`,
				children: _.range(2).map(ii => ({
					dataIndex: `${i}-${ii}`.toString(),
					title: `占位标题${i}-${ii}`,
					children: _.range(2).map(iii => ({
						dataIndex: (num++).toString(),
						title: `占位标题${num}`,
						children: []
					}))
				}))
			})),
			{
				dataIndex: (num++).toString(),
				title: `占位标题${num}`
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
