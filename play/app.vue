<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<div class="container">
		<m-modal type="error" class="confirmModal" :visible="show"
			:title="'上传后以excel中的能耗模型为准，所有项目必须重新绑定负载与分项的关系，请谨慎操作'">
			<template #content>
				<div>
					<m-input v-model="value" :error-text="'123123123123'" />
				</div>
			</template>
			<template #footer>
				<div>
					<div class="footers">
						<m-button type="default">取消</m-button>
						<m-button type="primary">确认上传</m-button>
					</div>
				</div>
			</template>
		</m-modal>
	</div>
</template>


<script lang="ts">
import { defineComponent, ref } from 'vue'
import _ from 'lodash'
export default defineComponent({
	components: {
	},
	setup() {
		const show = ref(true)

		const value = ref("123")

		return { show, value }
	}
})
</script>
<style>
.container {
	width: 100%;
	height: 450px;
}
</style>
