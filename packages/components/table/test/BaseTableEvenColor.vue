<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: chenpeng chenpeng1@persagy.com
 * @LastEditTime: 2023-07-07 18:55:16
-->
<template>
	<div class="container">
		<m-table :columns="list" :dataSource="data" :evenColor="true" :setting="true" :checkbox="true">
			<template #right>123</template>
		</m-table>
		<m-button @click="add" style="width: 100%">add</m-button>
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
		const add = () => {
			const index = data.value.length
			data.value.push({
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
			})
		}
		return { list, data, add }
	}
})
</script>
<style>
.container {
	width: 100%;
	height: 450px;
}
</style>
