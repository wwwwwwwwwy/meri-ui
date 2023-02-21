<template>
	<m-button type="primary" @click="open">点击打开 将message当成html渲染 类型的message-box</m-button>
	<m-button type="primary" @click="openalert">点击打开 传入虚拟dom的message 类型的message-box</m-button>
</template>

<script lang="ts">
import { defineComponent, h, ref, resolveComponent } from 'vue'
import MessageBox from '../index'
import Input from './input.vue'
export default defineComponent({
	setup() {
		const open = () => {
			MessageBox.confirm({
				type: 'danger',
				title: '标题',
				message: `<b>This is a message. <del>弹窗最小高度154px，最大高度198px</del> (即3行文字，文案最多不超过3行)</b>`,
				useHtmlString: true
			})
				.then(() => {})
				.catch(() => {})
		}
		const openalert = () => {
			MessageBox.confirm({
				type: 'primary',
				title: '标题',
				message: h(Input)
			})
				.then(() => {})
				.catch(() => {})
		}
		return { open, openalert }
	}
})
</script>
