<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<div class="container">
		<m-table :columns="list" :dataSource="data" :setting="true" :disableSelectAll="disableSelectAll" :checkbox="true">
		</m-table>
	</div>
</template>


<script lang="ts">
import { defineComponent, h, reactive, ref } from 'vue'
import _ from 'lodash'
export default defineComponent({
	components: {

	},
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
				checkbox: true,
				title: `占位文字-${index}`,
				sorter: !index,
				weight: 1
			}))
		)

		const disableSelectAll = ref(false);

		setInterval(() => {
			disableSelectAll.value = !disableSelectAll.value;

			console.log(disableSelectAll.value);
		}, 10000)

		return { list, data, disableSelectAll }
	}
})
</script>
<style>
.container {
	width: 100%;
	height: 450px;
}
</style>
