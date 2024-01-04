<template>
	<div class="container">
		<m-table
			:columns="list"
			:dataSource="data"
			:setting="true"
			@checkedChange="console.log"
			:mergeMethod="mergeMethod"
			:checkbox="true"
			:columnLine="true"
		>
		</m-table>
	</div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import _ from 'lodash'
export default defineComponent({
	components: {},
	setup() {
		const data = ref(
			_.range(50).map(index => {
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

		const list = ref([
			{
				dataIndex: '0',
				title: `纯文字表头`,
				weight: 1
			},
			{
				dataIndex: '1',
				title: `注释表头1`,
				desc: '注释内容1',
				width: 600,
				headerSlot: 'headerSlot'
			},
			{
				dataIndex: '2',
				title: `注释表头2`,
				desc: '注释内容2',
				width: 200,
				descIcon: 'IconMeriActionPublish'
			},
			{
				dataIndex: '3',
				title: `注释表头3`,
				desc: '注释内容3',
				weight: 1,
				descIcon: 'IconMeriActionSetting'
			}
		])

		const mergeMethod = (row: any, col: any, rowIndex: number, colIndex: number) => {
			if (rowIndex == 0 && (colIndex == 0 || colIndex == 2)) {
				return {
					rowspan: 3,
					colspan: 1
				}
			}

			if ((rowIndex == 1 || rowIndex == 2) && (colIndex == 0 || colIndex == 2)) {
				return {
					rowspan: 0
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
