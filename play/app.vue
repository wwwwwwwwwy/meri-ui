<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<div class="container">
		<m-table :columns="list" :dataSource="data" :setting="true" :checkbox="true"> </m-table>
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
				{ dataIndex: 'woNumber', title: '工单编号', minWidth: 96, resizable: true, checked: 'uncheck' },
				{ dataIndex: 'woName', title: '工单名称', minWidth: 96, resizable: true, checked: 'checked' },
				{
					dataIndex: 'createTime',
					title: '创建时间',
					minWidth: 146,
					sorter: true,
					resizable: true,
					sortOrder: '',
					checked: 'checked'
				},
				{ dataIndex: 'jobTypeName', title: '工作类型', minWidth: 96, resizable: true, checked: 'checked' },
				{ dataIndex: 'flowName', title: '流程', minWidth: 96, resizable: true, checked: 'checked' },
				{ dataIndex: 'orderFromType', title: '来源渠道', minWidth: 96, resizable: true, checked: 'uncheck' },
				{ dataIndex: 'orderState', title: '工单状态', minWidth: 114, resizable: true, checked: 'checked' },
				{ dataIndex: 'processMajorName', title: '处理专业', minWidth: 96, resizable: true, checked: 'checked' },
				{
					dataIndex: 'askStartTime',
					title: '要求开始时间',
					minWidth: 146,
					sorter: true,
					resizable: true,
					sortOrder: '',
					checked: 'checked'
				},
				{
					dataIndex: 'requiredActionTime',
					title: '要求响应时间',
					minWidth: 146,
					resizable: true,
					checked: 'checked'
				},
				{
					dataIndex: 'askEndTime',
					title: '要求完成时间',
					minWidth: 146,
					sorter: true,
					resizable: true,
					sortOrder: '',
					checked: 'checked'
				},
				{
					dataIndex: 'realFinishTime',
					title: '实际完成时间',
					minWidth: 146,
					sorter: true,
					resizable: true,
					sortOrder: '',
					checked: 'checked'
				},
				{
					dataIndex: 'handlers',
					title: '处理人',
					minWidth: 97,
					resizable: true,
					headerSlot: 'headerSlot',
					checked: 'checked'
				},
				{ dataIndex: 'overdueFlag', title: '是否逾期', minWidth: 96, resizable: true, checked: 'checked' },
				{ dataIndex: 'option', title: '操作', width: 114, minWidth: 114, maxWidth: '', fixed: 'right', onlyShow: true }
			]
		)

		return { list, data }
	}
})
</script>
<style>
.container {
	width: 100%;
	height: 450px;
}
</style>
