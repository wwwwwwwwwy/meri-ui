<!--
 * @Author: qiaoyingchun
 * @Date: 2022-12-28 14:26:51
 * @LastEditTime: 2023-09-11 10:42:48
 * @LastEditors: chenpeng chenpeng@persagy.com
 * @Description:
-->

<template>
	<div class="content">
		<m-modal
			type="info"
			:zIndex="3000"
			v-model:visible="show"
			:title="'我是一个小弹窗'"
			:content="' This is a message. 弹窗最小高度144px，最大高度166px (该对话框仅用于删除)111111111111111111111111111111111111111111111111111111'"
			@close="close"
		>
		</m-modal>
		<m-modal
			type="error"
			v-model:visible="showError"
			:title="'默认的警告弹窗'"
			:content="'底部样式可以自定义，标题可以没有，只有内容'"
			@close="close"
		>
		</m-modal>
		<m-modal
			type="error"
			v-model:visible="show2"
			:title="'这个弹窗只有有标题，没有内容。'"
			@close="close"
		></m-modal>
		<m-modal type="info" v-model:visible="show1" :content="'这个弹窗没有标题，只有内容'" @close="close"> </m-modal>
		<div>
			<m-button type="primary" @click="openModal">默认info弹框</m-button>
			<m-button type="primary" @click="openModalError" style="margin-left: 20px">默认error弹框</m-button>
			<m-button type="primary" @click="openModal2" style="margin-left: 20px">没有内容，只有标题</m-button>
			<m-button type="primary" @click="openModal1" style="margin-left: 20px">没有标题，只有内容</m-button>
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
		const openModalError = () => {
			showError.value = true
		}
		const closeModal = () => {
			show.value = false
		}
		const close = () => {}
		const openModal = () => {
			show.value = true
		}
		const openModal1 = () => {
			show1.value = true
		}
		const openModal2 = () => {
			show2.value = true
		}
		return {
			showError,
			openModalError,
			show,
			show1,
			show2,
			openModal1,
			openModal2,
			closeModal,
			close,
			openModal
		}
	}
})
</script>

<style lang="less" scoped>
html,
body,
#app,
.content {
	margin: 0;
	height: 100%;
	width: 100%;
}
.content {
	display: flex;
	.text {
		height: 100px;
		background-color: aqua;
	}
	.text1 {
		height: 1600px;
		background-color: #111;
	}
	.text2 {
		height: 100px;
		background-color: bisque;
	}
	.footers {
		padding: 20px;
		text-align: right;
	}
}
</style>
