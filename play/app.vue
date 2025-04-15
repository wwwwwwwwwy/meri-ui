<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<div class="container">
		<m-table :columns="list" :dataSource="data" @tableSetChange="tableSetChange" :setting="true" :checkbox="true">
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

		const list = ref(
			[
				{
					dataIndex: 'localName',
					title: '设备本地名称',
					ellipsis: true
				},
				{
					dataIndex: 'equipStatus',
					title: '设备状态',
					ellipsis: true,
					width: 88,
					minWidth: 88
				},
				{
					dataIndex: 'systems',
					title: '所属系统',
					ellipsis: true
				},
				{
					dataIndex: 'floorDesc',
					title: '所在楼层',
					ellipsis: true,
					width: 120
				},
				{
					dataIndex: 'brand',
					title: '设备品牌',
					ellipsis: true,
					width: 200
				},
				{
					dataIndex: 'specification',
					title: '设备型号',
					ellipsis: true,
					width: 120
				},
				{
					dataIndex: 'action',
					title: '操作',
					width: 98
				}
			]
		)

		const tableSetChange = (cols: any) => {
			// 需要删除相对的宽度，因为相对的宽度优先级比数值高
			for (const item of cols) {
				delete item.weight
			}

			list.value = cols as any
		}

		return { list, data, tableSetChange }
	}
})
</script>
<style>
.container {
	width: 100%;
	height: 450px;
}
</style>
