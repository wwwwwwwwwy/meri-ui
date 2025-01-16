<template>
	<m-button type="primary" @click="open">点击打开confirm类型的message-box</m-button>
	<m-button type="primary" @click="openalert">点击打开alert类型的message-box</m-button>
	<m-button type="primary" @click="openscorll">点击打开 背景锁定滚动 类型的message-box</m-button>
</template>

<script lang="ts">
import { defineComponent, ref, getCurrentInstance } from 'vue'
import $notify from '../../notification/src/NotificationProps'
export default defineComponent({
	setup() {
		const _this: any = getCurrentInstance()?.proxy
		const open = () => {
			_this
				.$messageBox({
					title: '标题标题标题标题标题标题标题标题标题标题标题标题标题标题标题',
					customClass: 'customClass',
					hasLoading: true,
					titleHidden: true,
					message: `This is a message. 弹窗最小高度154px，最大高度198px (即3行文字，文案最多不超过3行)his is a message. 弹窗最小高度154px，最大高度198px (即3行文字，文案最多不超过3行)`,
					beforeClose: (action: any, instance: any, done: () => void) => {
						if (action === 'confirm') {
							setTimeout(() => {
								done()
							}, 3000)
						} else {
							done()
						}
					}
				})
				.then(() => {
					$notify.success({ title: '点击确定', content: '点击确定' })
				})
				.catch(() => {
					$notify.success({ title: '点击取消或关闭', content: '点击取消或关闭' })
				})
		}
		const openalert = () => {
			_this.$alert({
				title: '标题',
				message: `11111111111111111111`
			})
		}
		const openscorll = () => {
			_this.$messageBox({
				title: '',
				message: `This is a message. 弹窗最小高度154px，最大高度198px (即3行文字，文案最多不超过3行)`,
				lockScroll: true
			})
		}
		return { open, openalert, openscorll }
	}
})
</script>
