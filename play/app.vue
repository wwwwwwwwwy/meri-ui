<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-28 19:32:04
-->
<template>
	<h2>基础表格</h2>
	<span>1</span>
	<span>0</span>
	<span>w</span>
	<span>W</span>
	<span>我</span>
	<m-table
		:checkbox="true"
		:setting="false"
		:columns="list"
		v-model:defaultCheckeds="defaultCheckeds"
		:dataSource="data"
	></m-table>
	<div>当前选中的IDS: {{ defaultCheckeds.join('/') }}</div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import _ from 'lodash'
import { MTable } from '../packages/components'
export default defineComponent({
	components: {
		MTable
	},
	setup() {
		const data = ref(
			_.range(30).map(index => {
				return {
					id: `id-${index}`,
					0: `0-${index}`,
					1: `1-${index}`,
					2: `2-${index}`,
					3: `3-${index}`,
					4: `4-${index}`,
					5: `5-${index}`,
					6: `6-${index}`,
					7: `7-${index}`,
					8: `8-${index}`,
					9: `9-${index}`,
					10: `10-${index}`,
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

		const defaultCheckeds = ref(_.range(30).map(index => `id-${index}`))

		const list = ref(
			_.range(20).map(index => ({
				id: index,
				dataIndex: index.toString(),
				title: `${'标题'}${index}`,
				align: ['left', 'center', 'right'][index % 3]
			}))
		)

		return { list, data, defaultCheckeds }
	}
})
</script>

<style lang="less">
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
