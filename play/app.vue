<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<div class="container">
		<m-table :columns="list" :dataSource="data" :setting="true" :checkbox="true"> </m-table>

		<m-button @click="changeTableData"> 修改表格内容 </m-button>

		<m-button @click="updateShowModal(true)"> 查看Modal弹窗 </m-button>
		<m-modal
			v-model:visible="showModal"
			@close="updateShowModal(false)"
			type="default"
		>
			<template #header>
				<div style="display: flex; word-wrap: break-word; word-break: break-all;">
					<div> sdfsdfsdsdfsdfsdsdfsdfsdsdfsdfsdsdfsdfsdsdfsdfsdsdfsdfsdsdfsdfsdsdfsdfsdsdfsdfsdsdfsdfsdsdfsdfsdsdfsdfsdsdfsdfsdsdfsdfsd </div>
				</div>
			</template>
			<template #content>
				sdfsdfdsfd
			</template>
		</m-modal>
	</div>
</template>


<script lang="ts">
import { defineComponent, h, reactive, ref } from 'vue'
import _ from 'lodash'
export default defineComponent({
	components: {},
	setup() {
		const pageNum = ref(1);

		const data = ref(
			_.range(20).map(index => {
				return {
					id: `id-${index}`,
					'0': `第${pageNum.value}页` + index,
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
			_.range(10).map(index => ({
				dataIndex: index.toString(),
				fixed: !index ? 'left' : index === 5 ? 'right' : 'center',
				title: `占位文字-${index}`,
				resizable: index != 3,
				width: 300
			}))
		)

		const changeTableData = () => {
			pageNum.value += 1;
			data.value = 
				_.range(20).map(index => {
					return {
						id: `id-${index}`,
						'0': `第${pageNum.value}页` + index,
						'1': 100 - index,
						'2': `占位文字-${index}`,
						'3': `占位文字-${index}`,
						'4': `占位文字-${index}`,
						'5': `占位文字`,
						'6': `占位文字-${index}`,
						'7': `占位文字`,
						'8': `占位文字-${index}`
					}
				});
		}

		const showModal = ref(false);
		const updateShowModal = (flag: any) => showModal.value = flag;

		return { list, data, changeTableData, showModal, updateShowModal }
	}
})
</script>
<style>
.container {
	width: 100%;
	height: 450px;
}
</style>
