<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: chenpeng chenpeng1@persagy.com
 * @LastEditTime: 2023-07-07 18:55:16
-->
<template>
	<div class="container">
		<m-table :columns="list" :dataSource="data" :mergeMethod="mergeMethod" :setting="true" :checkbox="true">
		</m-table>
	</div>
</template>

<script lang="ts">
import { defineComponent, h, reactive, ref } from 'vue'
import _ from 'lodash'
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

		const list = ref([
			{
				dataIndex: '0',
				title: '序号',
				weight: 1
			},
			{
				dataIndex: '1',
				title: '大小'
			},
			{
				dataIndex: '2',
				title: `右对齐`,
				weight: 1,
				headerSlot: 'right'
			}
		])

		const mergeMethod = (row: any, col: any, rowIndex: number, colIndex: number, isCheckBox = false) => {
			// 单元格不进行合并
			if (isCheckBox) {
				return {
					rowspan: 1,
					colspan: 1
				}
			}

			/**
			 * 第二行第一列合并第二行、第三行的第一列
			 */
			// 第二行第一列 单元格合并下面两行
			if (row.id == 'id-1' && col.dataIndex == '0') {
				return {
					rowspan: 3,
					colspan: 1
				}
			}
			// 第二行第三行第一列 不显示
			if ((row.id == 'id-2' || row.id == 'id-3') && col.dataIndex == '0') {
				return {
					rowspan: 0,
					colspan: 1
				}
			}

			/**
			 * 第二行第一列合并第二行的第二列
			 */
			// 第二行第一列 单元格合并下面两行
			if (row.id == 'id-1' && col.dataIndex == '2') {
				return {
					rowspan: 2,
					colspan: 1
				}
			}

			// 第二行第三行第一列 不显示
			if (row.id == 'id-2' && col.dataIndex == '2') {
				return {
					rowspan: 0,
					colspan: 1
				}
			}

			// 第二行第三行第一列 不显示
			if (row.id == 'id-2' && col.dataIndex == '0') {
				return {
					rowspan: 0,
					colspan: 1
				}
			}

			return {
				rowspan: 1,
				colspan: 1
			}
		}

		return { list, data, mergeMethod }
	}
})
</script>
<style>
.container {
	width: 100%;
	height: 450px;
}
</style>
