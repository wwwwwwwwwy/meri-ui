<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<div class="container">
		<m-table :columns="list" :dataSource="data" :setting="true"> </m-table>
	</div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import _ from 'lodash'
export default defineComponent({
	components: {},
	setup() {
		const data = ref([
			{
				'0': '1',
				'1': '内容1-0',
				'2': '内容2-0',
				'3': 0,
				'4': 1000,
				'5': '内容5-0',
				'6': '内容6-0',
				'7': '内容7-0',
				id: 'id-0',
				open: true,
				checkbox: true,
				children: [
					{
						'0': '1-1',
						'1': '内容1-0-0',
						'2': '内容2-0-0',
						'3': 0,
						'4': 1000,
						'5': '内容5-0-0',
						'6': '内容6-0-0',
						'7': '内容7-0-0',
						id: 'id-0-0',
						checkbox: true,
						open: true,
						children: [
							{
								'0': '1-1-1',
								'1': '内容1-0-1',
								'2': '内容2-0-1',
								'3': 1,
								'4': 999,
								'5': '内容5-0-1',
								'6': '内容6-0-1',
								'7': '内容7-0-1',
								id: 'id-0-1',
								checkbox: true,
								open: true
							}
						]
					},
					{
						'0': '1-2',
						'1': '内容1-0-1',
						'2': '内容2-0-1',
						'3': 1,
						'4': 999,
						'5': '内容5-0-1',
						'6': '内容6-0-1',
						'7': '内容7-0-1',
						id: 'id-0-1',
						checkbox: true,
						open: true,
						children: [
							{
								'0': '1-2-1',
								'1': '内容1-0-1',
								'2': '内容2-0-1',
								'3': 1,
								'4': 999,
								'5': '内容5-0-1',
								'6': '内容6-0-1',
								'7': '内容7-0-1',
								id: 'id-0-1',
								checkbox: true,
								open: true,
								children: [
									{
										'0': '1-2-1-1',
										'1': '内容1-0-1',
										'2': '内容2-0-1',
										'3': 1,
										'4': 999,
										'5': '内容5-0-1',
										'6': '内容6-0-1',
										'7': '内容7-0-1',
										id: 'id-0-1',
										checkbox: true,
										open: true
									}
								]
							}
						]
					}
				]
			},
			{
				'0': '2',
				'1': '内容1-1',
				'2': '内容2-1',
				'3': 1,
				'4': 999,
				'5': '内容5-1',
				'6': '内容6-1',
				'7': '内容7-1',
				id: 'id-1',
				open: true,
				checkbox: true,
				children: []
			}
		])

		const list = ref(
			_.range(5).map(index => ({
				dataIndex: index.toString(),
				fixed: !index ? 'left' : index === 4 ? 'right' : 'center',
				title: `标题-${index}`,
				sorter: index === 3,
				resizable: index === 2,
				ellipsis: true,
				weight: 1
			}))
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
