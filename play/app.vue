<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: chenpeng chenpeng1@persagy.com
 * @LastEditTime: 2023-07-07 18:55:16
-->
<template>
	<div class="container">
		<m-table :columns="list" :dataSource="data" :setting="true" :columnLine="true" :checkbox="true">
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
			[]
		)

		const list = ref(
			_.range(4).map(index => ({
				dataIndex: index.toString(),
				title: `占位文字-${index}`,
				sorter: !index,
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
