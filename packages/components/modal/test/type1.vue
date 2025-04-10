<template>
	<div>
		<m-modal type="info" :zIndex="3000" v-model:visible="show" :title="'我是一个小弹窗'"
			:content="' This is a message. 弹窗最小高度144px，最大高度166px (该对话框仅用于删除)111111111111111111111111111111111111111111111111111111'">
		</m-modal>
		<m-modal type="error" v-model:visible="showError" :title="'默认的警告弹窗'" :content="'底部样式可以自定义，标题可以没有，只有内容'">
		</m-modal>
		<m-modal type="error" v-model:visible="show2" :title="'这个弹窗只有有标题，没有内容。'"></m-modal>
		<m-modal type="info" v-model:visible="show1" :content="'这个弹窗没有标题，只有内容'"> </m-modal>
		<div class="content">
			<m-button type="primary" @click="show = true">默认info弹框</m-button>
			<m-button type="primary" @click="showError = true">默认error弹框</m-button>
			<m-button type="primary" @click="show2 = true">没有内容，只有标题</m-button>
			<m-button type="primary" @click="show1 = true">没有标题，只有内容</m-button>
		</div>
	</div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'

export default defineComponent({
	setup() {
		const show = ref(false)
		const show1 = ref(false)
		const show2 = ref(false)
		const showError = ref(false)

		return {
			show,
			show1,
			show2,
			showError,
		}
	}
})
</script>
<style lang="less" scoped>
.content {
	display: flex;
	gap: 20px;
}
</style>
