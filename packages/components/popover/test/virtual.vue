<template>
	<m-button v-for="item in 20" :id="'btn' + item" @click="click('btn' + item)">触发点{{ item }}</m-button>
	<br />
	<br />
	<br />
	<br />
	<m-popover
		virtualTriggering
		content="我是提示文字"
		:virtual-ref="Btn"
		trigger="manually"
		:isOpen="isOpen"
		@mouseEnter="mouseEnter"
	>
	</m-popover>
</template>
<script lang="ts" setup>
import { ref } from 'vue'
const Btn = ref()
const isOpen = ref(false)
const list = ref([{ id: 'btn' }])
const click = (id: string) => {
	Btn.value = document.querySelector('#' + id)
	isOpen.value = !isOpen.value
}
const mouseEnter = () => {
	console.log(123123)
}
</script>
<style lang="less" scoped></style>
