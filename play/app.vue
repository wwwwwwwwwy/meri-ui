<!--
 * @Author: guoxiaohuan
 * @Date: 2023-09-22 11:36:15
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2023-10-24 19:52:15
 * @Description: 
-->
<template>
	<div>
		<m-modal type="default" v-model:visible="show" :title="'我是一个小弹窗'" @close="close" :align-center="false">
			<template #content>
				<div class="container">
					<m-table
						:columns="list"
						:dataSource="data"
						:setting="true"
						:tooltipPosition="'fixed'"
						:checkbox="true"
					>
						<template #tooltip="{ checkeds }">
							已选择 {{ checkeds.length }} 项目 (这块内容是插槽自己填写)
							<m-button>下载</m-button>
							<m-button>删除</m-button>
							(这块内容是插槽自己填写)
						</template>
					</m-table>
				</div>
			</template>
			<template #footer>
				<m-button type="default" @click.stop="closeModals">取消</m-button>
				<m-button type="primary" @click.stop="closeModals">确定</m-button>
			</template>
		</m-modal>
		<m-button type="primary" @click="openModals" style="margin-right: 20px">默认弹框</m-button>
	</div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import _ from 'lodash'
export default defineComponent({
	setup() {
		const value = ref('')
		const show = ref(false)
		const show1 = ref(false)
		const show2 = ref(false)
		const closeModals = () => {
			show.value = false
		}
		const closeModals1 = () => {
			show1.value = false
		}
		const closeModals2 = () => {
			show2.value = false
		}
		const close = () => {
			show.value = false
		}
		const close1 = () => {
			show1.value = false
		}
		const close2 = () => {
			show2.value = false
		}
		const openModals = () => {
			show.value = true
		}
		const openModals1 = () => {
			show1.value = true
		}
		const openModals2 = () => {
			show2.value = true
		}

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

		const list = ref(
			_.range(4).map(index => ({
				dataIndex: index.toString(),
				title: `占位文字-${index}`,
				sorter: !index,
				weight: 1
			}))
		)

		return {
			list,
			data,
			value,
			show,
			show1,
			show2,
			openModals,
			closeModals1,
			closeModals2,
			openModals1,
			openModals2,
			closeModals,
			close,
			close1,
			close2
		}
	}
})
</script>
<style>

.container{
	max-height: 300px;
	height: 100%;
	width: 100%;
	overflow: hidden;
}

html,
body,
#app {
	height: 100%;
	width: 100%;
	margin: 0;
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
