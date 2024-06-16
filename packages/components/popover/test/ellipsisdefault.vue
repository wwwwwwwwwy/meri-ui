<!--
 * @Description:
 * @Author: Devin
 * @Date: 2022-09-06 18:18:59
 * @LastEditTime: 2024-06-14 16:35:25
 * @LastEditors: chenpeng1 chenpeng1@persagy.com
 * @Reference:
-->

<template>
	<m-button @click="disabled = !disabled">（当前{{ disabled ? '禁用' : '启用' }}）</m-button>
	<m-popover trigger="click" @show="show" @hide="open = false" :show-animation="false">
		<template #content>
			123
			<div v-show="open" v-ellipsis class="m-ellipsis" style="width: 50px">1111111111111111111111111111</div>
		</template>
		<div
			style="width: 250px; line-height: normal; cursor: default"
			class="m-ellipsis"
			v-ellipsis
			:ellipsis-disabled="disabled"
		>
			<span style="color: red;">https://baidu.comhttps://baidu.comhttps://baidu.comhttps://baidu.com</span>
		</div>
	</m-popover>

	<div
		style="width: 250px; height: 65px; line-height: normal; cursor: default"
		class="m-ellipsis1"
		v-ellipsis
		:ellipsis-disabled="disabled"
	>
		{{ text }}
	</div>
	<m-button @click="add">增加字数</m-button>
</template>

<script lang="ts">
import { defineComponent, reactive, ref, toRefs } from 'vue'

export default defineComponent({
	setup() {
		const state = reactive({
			text: '只要你肯回头望,会发现我一直都在,会发现我一直都在,只要你肯回头望,只要你肯回头望',
			open: false
		})
		const add = () => {
			state.text += ',会发现我一直都在'
		}
		const show = () => {
			setTimeout(() => {
				state.open = true
			}, 1000)
		}
		return { ...toRefs(state), add, show, disabled: ref(false) }
	}
})
</script>
<style lang="less" scoped>
.m-ellipsis1 {
	overflow: hidden;
	text-overflow: ellipsis;
	display: -webkit-box;
	-webkit-line-clamp: 3;
	-webkit-box-orient: vertical;
}
</style>
