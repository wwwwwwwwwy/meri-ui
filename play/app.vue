<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<div class="abc">
		<m-select-create ref="aaa" v-model="select" :options="options" />
		<m-select-create ref="aaa" v-model="select1" :options="options" :multiple="false" />
		<m-select-create ref="aaa" v-model="select2" :options="options" :multiple="false" panelHeader />
	</div>
</template>

<script lang="ts">
import { defineComponent, h, reactive, ref } from 'vue'
import _ from 'lodash'
import { Row } from '../dist/dist/table/src/TableProps'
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

const select = ref([
	{ id: 1, name: '11111111111111111111111111111' },
	{ id: 2, name: '2222222222222222222' }
])

const select1 = ref(7)
const select2 = ref(6)
const options = ref([
	{ id: 1, name: '11111111111111111111111111111' },
	{ id: 2, name: '2222222222222222222' },
	{ id: 3, name: '33333333333333333' },
	{ id: 4, name: '3444444444444444' },
	{ id: 5, name: '5555555555' },
	{ id: 6, name: '666666666' },
	{ id: 7, name: '7' },
	{ id: 8, name: '8' },
	{ id: 9, name: '9' },
	{ id: 10, name: '10' },
	{ id: 11, name: '11' }
])
</script>
<style>
.container {
	width: 100%;
	height: 450px;
}

.on.meri-table-element-tr .meri-table-element-td{
	background: red;
}
</style>
