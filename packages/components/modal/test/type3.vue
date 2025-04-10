<template>
	<div>
		<m-modal type="default" v-model:visible="show" :title="'我是一个小弹窗'" :align-center="false" :max-width="'80%'">
			<template #content>
				<div>
					高举中国特色社会主义伟大旗帜旗帜
					<m-input :type="'textarea'" placeholder="请输入" :maxlength="50" v-model="value" :height="200">
					</m-input>
				</div>
			</template>
			<template #footer>
				<m-button type="default" @click.stop="show = false">取消</m-button>
				<m-button type="primary" @click.stop="show = false">确定</m-button>
			</template>
		</m-modal>
		<m-button type="primary" @click="show = true">默认弹框</m-button>
	</div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
export default defineComponent({
	setup() {
		const value = ref('')
		const show = ref(false)
		const show1 = ref(false)
		const show2 = ref(false)
		return {
			value,
			show,
			show1,
			show2
		}
	}
})
</script>