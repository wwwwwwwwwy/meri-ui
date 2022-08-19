<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<h2>order</h2>
	<div>
		<m-table :columns="list" :dataSource="data"></m-table>
	</div>
	<br />
	<div>
		<m-table :columns="list" :size="'small'" :dataSource="data"></m-table>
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
					'0': `内容0-${index}`,
					'1': `内容1-${index}`,
					'2': `内容2-${index}`,
					'3': `内容3-${index}`,
					'4': `内容4-${index}`,
					'5': `内容5-${index}`,
					'6': `内容6-${index}`,
					'7': `内容7-${index}`,
					'8': `内容8-${index}`,
					'9': `内容9-${index}`,
					'11': `内容11-${index}`,
					'12': `内容12-${index}`,
					'13': `内容13-${index}`,
					'14': `内容14-${index}`,
					'15': `内容15-${index}`,
					'16': `内容16-${index}`,
					'17': `内容17-${index}`,
					'18': `内容18-${index}`,
					'19': `内容19-${index}`
				}
			})
		)

		const list = ref(
			_.range(8).map(index => ({
				dataIndex: index.toString(),
				title: `${['左', '中', '右'][index % 3]}-${index}:`,
				weight: 1,
				align: ['left', 'center', 'right'][index % 3]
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
