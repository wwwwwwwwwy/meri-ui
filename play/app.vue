<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: Devin
 * @LastEditTime: 2022-08-03 18:00:28
-->
<template>
	<div class="main">
		<m-button @click="open">打开</m-button>
		<m-button @click="openprimary">打开primary</m-button>
		<m-button @click="opendanger">打开danger</m-button>
	</div>
</template>

<script lang="ts">
import { computed, defineComponent, h, ref } from 'vue'
import MessageBox from '../packages/components/messageBox/src/message'
import { IconMeriComponentNotificationError } from 'meri-icon'
export default defineComponent({
	components: {},
	setup() {
		const modelValue = ref(false)
		const open = () => {
			MessageBox.confirm({
				type: 'default',
				title: '标题',
				message: `<b>This is a message. 弹窗最小高度154px，最大高度198px (即3行文字，文案最多不超过3行)</b>`,
				useHtmlString: true,
				callback(action, app) {
					console.log(action)
					console.log(app)
				}
			})
				.then(() => {
					console.log('confirm')
				})
				.catch(() => {
					console.log('cancel')
				})
		}
		const openprimary = () => {
			MessageBox({
				type: 'primary',
				message: h('p', { style: { color: 'red' } }, '这是虚拟dom'),
				icon: h(IconMeriComponentNotificationError, { size: 24 })
			})
				.then(() => {
					console.log('confirm')
				})
				.catch(() => {
					console.log('cancel')
				})
		}
		const opendanger = () => {
			MessageBox({
				type: 'danger',
				title: '危险',
				message: `This is a message. 弹窗最小高度154px，最大高度198px (即3行文字，文案最多不超过3行)`
			})
				.then(() => {
					console.log('confirm')
				})
				.catch(() => {
					console.log('cancel')
				})
		}
		return { modelValue, open, openprimary, opendanger }
	}
})
</script>

<style lang="less">
html,
body,
#app {
	height: 100%;
	margin: 0;
}
</style>
