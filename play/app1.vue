<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<h2>order</h2>
	<m-table
		:checkbox="true"
		:columns="list"
		@orderChange="orderChange"
		v-model:defaultCheckeds="checkeds"
		:dataSource="data"
	></m-table>
</template>


<script lang="ts">
import { defineComponent, reactive, ref } from 'vue'
import _ from 'lodash'
import { MTable } from '../packages/components'
export default defineComponent({
	components: {
		MTable
	},
	setup() {
		const data = ref(
			_.range(100).map(index => {
				return {
					id: `id-${index}`,
					0: index,
					1: `2222222222222222222222222222222222221-${index}`,
					2: `22222222222222222222222222222222222212-${index}`,
					3: `22222222222222222222222222222222222213-${index}`,
					4: `4-${index}`,
					5: `5-${index}`,
					6: `6-${index}`,
					7: `7-${index}`,
					8: `8-${index}`,
					9: `9-${index}`,
					11: `11-${index}`,
					12: `12-${index}`,
					13: `13-${index}`,
					14: `14-${index}`,
					15: `15-${index}`,
					16: `16-${index}`,
					17: `17-${index}`,
					18: `18-${index}`,
					19: `19-${index}`
				}
			})
		)

		const list = ref(
			_.range(10).map(index => ({
				id: 0,
				dataIndex: index,
				defaultSortOrder: index === 0 ? 'ascend' : null,
				title:
					index < 4
						? `超长超长超长超长超长超长超长超长超长超长超长超长超长超长超长超长超长超长超长超长超长超长超长超长标题${index}:`
						: `标题${index}:`,
				// fixed: index < 2 ? 'left' : index > 7 ? 'right' : 'center',
				// flex: (index % 3) + 1,
				minWidth: 50,
				// desc: '描述的信息描述的信息描述的信息描述的信息描述的信息描述的信息描述的信息',
				// ellipsis: true,
				// // 当前是否支持排序
				// sortOder: true
			}))
		)

		const checkeds = ref([])

		const orderChange = (item: any, state: string) => {
			console.log(item, state)

			data.value.sort((a, b) => {
				return ['ascend',void 0].includes(state) ? a['0'] - b['0'] : b['0'] - a['0']
			})
		}

		return { list, data, checkeds, orderChange }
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
.aaa {
	width: 200px;
	text-overflow: ellipsis;
	overflow: hidden;
	white-space: nowrap;
}
.ssssss {
	height: 100%;
	width: 100%;
	display: flex;
}
.left {
	flex: 1;
	overflow: auto;
	margin-right: 20px;
}
.left > div {
	height: 200px;
}
.left > div:nth-of-type(even) {
	background-color: bisque;
}
.right {
	flex: 0 0 230px;
}
</style>
