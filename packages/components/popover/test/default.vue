
<template>
	<m-popover content="我是提示文字" @clickEvent="clickEvent" @mouseEnter="mouseEnter" :enterable="true">
		<m-button>hover</m-button>
	</m-popover>
	<m-popover content="我是提示文字" trigger="click" @clickEvent="clickEvent">
		<m-button>click</m-button>
	</m-popover>
	<m-popover content="我是提示文字" @clickEvent="clickEvent" :isOpen="isOpen" trigger="manually" @scroll="scroll">
		<m-button @click="isOpen = !isOpen" style="height: 50px">manually</m-button>
	</m-popover>
</template>

<script lang="ts" setup>
import { defineComponent, ref } from 'vue'
const isOpen = ref<boolean>(false)
const mouseEnter = () => {
	console.log(123)
}
const clickEvent = (e: Event, type: boolean) => {
	console.log(e)
	console.log(type)
}
const scroll = (e: Event) => {
	console.log(e)
}
</script>
