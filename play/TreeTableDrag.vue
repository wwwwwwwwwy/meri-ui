<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<h2>order</h2>
	<div>
		<m-table :columns="list" :dataSource="data" :setting="true"></m-table>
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
			_.range(8).map(index => {
				return {
					id: `id-${index}`,
					'0': `内容0-${index}`,
					'1': `内容1-${index}`,
					'2': `内容2-${index}`,
					'3': index,
					'4': 1000 - index,
					'5': `内容5-${index}`,
					'6': `内容6-${index}`,
					'7': `内容7-${index}`,
					checkbox: true,
					children: _.range(2).map(i => ({
						id: `id-${index}-${i}`,
						'0': `内容0-${index}-${i}`,
						'1': `内容1-${index}-${i}`,
						'2': `内容2-${index}-${i}`,
						'3': index + i,
						'4': 1000 - index - i,
						'5': `内容5-${index}-${i}`,
						'6': `内容6-${index}-${i}`,
						'7': `内容7-${index}-${i}`,
						checkbox: true,
						children: _.range(2).map(ii => ({
							id: `id-${index}-${i}-${ii}`,
							'0': `内容0-${index}-${i}-${ii}`,
							'1': `内容1-${index}-${i}-${ii}`,
							'2': `内容2-${index}-${i}-${ii}`,
							'3': index + i + ii,
							'4': 1000 - index - i - ii,
							'5': `内容5-${index}-${i}-${ii}`,
							'6': `内容6-${index}-${i}-${ii}`,
							'7': `内容7-${index}-${i}-${ii}`,
							checkbox: true
						}))
					}))
				}
			})
		)

		console.log(data)

		const list = ref(
			_.range(8).map(index => ({
				dataIndex: index.toString(),
				onlyShow: index == 0,
				fixed: index === 0 ? 'left' : index === 7 ? 'right' : 'center',
				resizable: index === 0 || index === 1,
				title:
					index == 0
						? '固定宽100px'
						: index === 1
						? '超出隐藏超出隐藏超出隐藏超出隐藏超出隐藏超出隐藏超出隐藏'
						: index === 3 || index === 4
						? '排序'
						: `标题${index}:`,
				width: 200,
				ellipsis: index == 1,
				// weight: 1,
				desc: index == 2 ? '这个的图标的描述这个的图标的描述' : void 0,
				sorter: index === 3 || index === 4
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
