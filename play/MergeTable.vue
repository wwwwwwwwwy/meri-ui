<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<h2>order</h2>
	<div class="container">
		<m-table
			:columns="list"
			:mergeMethod="mergeMethod"
			:dataSource="data"
			:setting="true"
			:checkbox="true"
			:columnLine="true"
		></m-table>
	</div>
</template>


<script lang="ts">
import { defineComponent, h, reactive, ref } from 'vue'
import _ from 'lodash'
import { MTable } from '../packages/components'
import { Column, Row } from '../packages/components/table/src/TableProps'
export default defineComponent({
	components: {
		MTable
	},
	setup() {
		const data = ref(
			_.range(400).map(index => {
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

		const mergeMethod = (row: Row, col: Column, rowIndex: number, colIndex: number) => {
			// if (rowIndex == 0 && (colIndex == 0 || colIndex == 2)) {
			// 	return {
			// 		rowspan: 3,
			// 		colspan: 1
			// 	}
			// }

			// if ((rowIndex == 1 || rowIndex == 2) && (colIndex == 0 || colIndex == 2)) {
			// 	return {
			// 		rowspan: 0
			// 	}
			// }


			return {
				rowspan: 1,
				colspan: 1
			}
		}

		const list = ref([
			{
				dataIndex: (num++ + 5).toString(),
				title: `一级标题0`,
				fixed: 'left',
				resizable: true
			},
			..._.range(2).map(i => ({
				dataIndex: i.toString(),
				title: `一级标题${i + 1}`,
				resizable: true,
				children: _.range(2).map(ii => ({
					dataIndex: `${i}-${ii}`.toString(),
					title: `二级标题${i}-${ii}`,
					resizable: true,
					children: _.range(2).map(iii => ({
						dataIndex: (num++).toString(),
						title: `三级标题${iii}-${num}`,
						resizable: true,
						children: []
					}))
				}))
			})),
			{
				dataIndex: (num++ + 10).toString(),
				title: `一级标题3`,
				resizable: true,
				fixed: 'right'
			}
		])

		return { list, data, mergeMethod }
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

.container {
	width: 80vw;
	height: 600px;
}
</style>
