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
import { defineComponent, h, reactive, ref } from 'vue'
import _ from 'lodash'
import { MTable } from '../packages/components'
import { Column, Row } from '../packages/components/table/src/TableProps'
export default defineComponent({
	components: {
		MTable
	},
	setup() {
		const data = ref(
			_.range(10).map(index => {
				return {
					id: `id-${index}`,
					'0': index,
					'1': 10 - index,
					'2': `内容-${index}`,
					'3': `内容-${index}`,
					'4': `内容-${index}`,
					'5': `内容-${index}`,
					'6': `内容-${index}`,
					'7': `内容-${index}`,
					'8': `内容-${index}`,
					'9': `内容-${index}`,
					'11': `内容-${index}`,
					'12': `内容-${index}`,
					'13': `内容-${index}`,
					'14': `内容-${index}`,
					'15': `内容-${index}`,
					'16': `内容-${index}`,
					'17': `内容-${index}`,
					'18': `内容-${index}`,
					'19': `内容-${index}`,
					children: [
						{
							id: `id-${index}-${index}`,
							'0': index,
							'1': `内容1-${index}-${index}`,
							'2': `内容1-${index}-${index}`,
							'3': `内容1-${index}-${index}`,
							'4': `内容1-${index}-${index}`,
							'5': `内容1-${index}-${index}`,
							'6': `内容1-${index}-${index}`,
							'7': `内容1-${index}-${index}`,
							'8': `内容1-${index}-${index}`,
							'9': `内容1-${index}-${index}`,
							'11': `内容1-${index}-${index}`,
							'12': `内容1-${index}-${index}`,
							'13': `内容1-${index}-${index}`,
							'14': `内容1-${index}-${index}`,
							'15': `内容1-${index}-${index}`,
							'16': `内容1-${index}-${index}`,
							'17': `内容1-${index}-${index}`,
							'18': `内容1-${index}-${index}`,
							'19': `内容1-${index}-${index}`
						},
						{
							id: `id2-${index}-${index}`,
							'0': index,
							'1': `内容2-${index}-${index}`,
							'2': `内容2-${index}-${index}`,
							'3': `内容2-${index}-${index}`,
							'4': `内容2-${index}-${index}`,
							'5': `内容2-${index}-${index}`,
							'6': `内容2-${index}-${index}`,
							'7': `内容2-${index}-${index}`,
							'8': `内容2-${index}-${index}`,
							'9': `内容2-${index}-${index}`,
							'11': `内容2-${index}-${index}`,
							'12': `内容2-${index}-${index}`,
							'13': `内容2-${index}-${index}`,
							'14': `内容2-${index}-${index}`,
							'15': `内容2-${index}-${index}`,
							'16': `内容2-${index}-${index}`,
							'17': `内容2-${index}-${index}`,
							'18': `内容2-${index}-${index}`,
							'19': `内容2-${index}-${index}`
						}
					]
				}
			})
		)

		const list = ref(
			_.range(10).map(index => ({
				dataIndex: index.toString(),
				sortOder: index === 0 || index === 1,
				defaultSortOrder: index === 0 ? 'ascend' : null,
				title: index === 3 ? '标题超级长标题超级长标题超级长标题超级长标题超级长标题超级长' : `标题${index}:`,
				fixed: index < 2 ? 'left' : index > 7 ? 'right' : 'center',
				minWidth: 50,
				width: index % 2 === 0 ? 200 : void 0,
				weight: index % 2 === 1 ? 1 : void 0,
				ellipsis: index === 3,
				desc: index === 4 ? '描述的信息描述的信息描述的信息描述的信息描述的信息描述的信息描述的信息' : void 0,
				render:
					index === 6
						? (col: Column, row: Row) => {
								return h('span', {}, `render${row[col.dataIndex]}`)
						  }
						: void 0,
			}))
		)

		const checkeds = ref([])

		const orderChange = (item: any, state: string) => {
			console.log(item, state)

			data.value.sort((a, b) => {
				return ['ascend', void 0].includes(state) ? a['0'] - b['0'] : b['0'] - a['0']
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
