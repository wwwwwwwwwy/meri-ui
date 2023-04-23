<template>
	<div class="container">
		<m-table :columns="list" :dataSource="data">
			<template #data3="row">
				<m-form-item
					label=""
					:item-model="row.id"
					:rules="{ required: true, message: '请输入邮箱', trigger: ['change', 'blur'] }"
					ref="item"
					prop="email"
          errorUsePopover
					style="--m-form-item-margin: 0"
				>
					<m-input v-model="row.id"></m-input>
				</m-form-item>
			</template>
		</m-table>
	</div>
</template>

<script lang="ts">
import { defineComponent, h, reactive, ref } from 'vue'
import _ from 'lodash'
export default defineComponent({
	components: {},
	setup() {
		const data = ref(
			_.range(20).map(index => {
				return {
					id: `id-${index}`,
					data0: index,
					data1: 100 - index,
					data2: `占位文字-${index}`,
					data3: `占位文字-${index}`,
					data4: `占位文字-${index}`,
					data5: `占位文字`,
					data6: `占位文字-${index}`,
					data7: `占位文字`,
					data8: `占位文字-${index}`
				}
			})
		)

		const list = ref(
			_.range(4).map(index => ({
				dataIndex: 'data' + index.toString(),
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
