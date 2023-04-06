<template>
	<m-button id="btn" @click="click('btn')">点</m-button>
	<m-button id="btn1" @click="click('btn1')">点</m-button>
	<br />
	<br />
	<br />
	<br />
	<m-popover virtualTriggering content="我是提示文字" :virtual-ref="Btn" trigger="manually" :isOpen="isOpen">
	</m-popover>
</template>
<script lang="ts" setup>
import { ref } from 'vue'
const Btn = ref()
const isOpen = ref(false)
const click = (id: string) => {
	Btn.value = document.querySelector('#' + id)
	isOpen.value = !isOpen.value
}
</script>
<style lang="less" scoped></style>