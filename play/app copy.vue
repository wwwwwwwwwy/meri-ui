<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<div class="container">
		<m-table :columns="list" :dataSource="data" :setting="true" :formatter="formatter" :settingConfirmText="'确1定'" :settingAllExpand="true" :checkbox="true"> </m-table>
	</div>
</template>

<script lang="ts">
import { defineComponent, h, reactive, ref } from 'vue'
import _ from 'lodash'
import { settingConfirmText } from '../packages/components/table/src/TableProps'
export default defineComponent({
	components: {},
	setup() {
		const data = ref(
			_.range(0).map(index => {
				return {
					id: `id-${index}`,
					'0': index,
					'1': 100 - index,
					'2': index,
					'3': `占位文字-${index}`,
					'4': `占位文字-${index}`,
					'5': `占位文字`,
					'6': `占位文字-${index}`,
					'7': `占位文字`,
					'8': `占位文字-${index}`
				}
			})
		)

		const list = ref(_.range(30).map(index => {
			return {
				dataIndex: index.toString(),
				title: `纯文字表头${index}`,
				weight: 1
			}
		}))

		const formatter = (row: any, col: any, rowIndex: any, colIndex: any) => {

			return row[col.dataIndex] || "--";
		}

		return { list, data, formatter }
	}
})
</script>
<style>
.container {
	width: 100%;
	height: 450px;
}
</style>
