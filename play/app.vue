<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<div class="container">
		<m-table
			:columns="list"
			:dataSource="data"
			:setting="true"
			:activeRows="activeRow"
			:rowClassName="rowClassName"
			:checkbox="true"
			@rowClick="rowClick"
		>
		</m-table>
	</div>
</template>

<script lang="ts">
import { defineComponent, h, reactive, ref } from 'vue'
import _ from 'lodash'
import { Row } from '../dist/dist/table/src/TableProps'
export default defineComponent({
	components: {},
	setup() {
		const data = ref(
			_.range(20).map(index => {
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

		const list = ref(
			_.range(4).map(index => ({
				dataIndex: index.toString(),
				title: `占位文字-${index}`,
				sorter: !index,
				weight: 1
			}))
		)

		const activeRow = ref(['id-4', 'id-5'])

		// 点击事件
		const rowClick = (e: Event, row: Row) => {
			console.log(row)
			if (activeRow.value.includes(row.id)) {
				activeRow.value = activeRow.value.filter(item => item !== row.id)
				return
			} else {
				activeRow.value.push(row.id)
			}
		}

		const rowClassName = (row: Row, rowIndex: number) => {
			return rowIndex === 7 ? 'on' : ''
		}

		return { list, data, rowClassName, activeRow, rowClick }
	}
})
</script>
<style>
.container {
	width: 100%;
	height: 450px;
}

.on.meri-table-element-tr .meri-table-element-td {
	background: var(--blue-300);
}
</style>
