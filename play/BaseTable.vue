<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<h2>order</h2>
	<div class="container">
		<m-table :columns="list" :dataSource="data" :setting="true" :checkbox="true">
			<template #tooltip="{ checkeds }">
				已选择 {{ checkeds.length }} 项目
				(这块内容是插槽自己填写)
				<m-button>下载</m-button>
				<m-button>删除</m-button>
				(这块内容是插槽自己填写)
			</template>
		</m-table>
	</div>
</template>


<script lang="ts">
import { defineComponent, h, reactive, ref } from 'vue'
import _ from 'lodash'
import { MTable } from '../packages/components'
export default defineComponent({
	components: {
		MTable
	},
	setup() {
		const data = ref(
			_.range(40).map(index => {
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
			_.range(8).map(index => ({
				dataIndex: index.toString(),
				fixed: !index ? "left" : index === 7 ? "right" : "center",
				title: `标题-${index}`,
				sorter: !index || index === 1,
				desc: index == 3 || index == 1 ? "描述描述描述描述描述描述" : null,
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
html,
body,
#app {
	height: 100%;
	width: 100%;
	margin: 0;
	display: flex;
	justify-content: center;
	align-items: center;
}

* {
	box-sizing: border-box;
}

.container {
	width: 80vw;
	height: 600px;
}
</style>
