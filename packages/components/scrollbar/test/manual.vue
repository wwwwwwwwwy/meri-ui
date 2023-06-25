<template>
	<m-scrollbar ref="scrollbarRef" :height="300" @scroll="scroll" @scrollToBoundary="scrollToBoundary" always>
		<m-list-skeleton v-for="i in 10" />
	</m-scrollbar>
	Top : <m-input-number v-model="top"></m-input-number> Left : <m-input-number v-model="left"></m-input-number>
  <m-button @click="scrollToRight">滚动到右侧</m-button>
  <m-button @click="scrollToBottom">滚动到底部</m-button>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import { $Message } from '../../message/index'

const scrollbarRef = ref()
const top = ref(0)
const left = ref(0)
const scroll = ({ scrollLeft, scrollTop }: { scrollLeft: number; scrollTop: number }) => {
	top.value = scrollTop
	left.value = scrollLeft
}
const scrollToBoundary = (Boundary: 'left' | 'right' | 'top' | 'bottom') => {
	console.log(Boundary)
}
const scrollToRight = () => {
	scrollbarRef.value!.setScrollLeft('end')
}
const scrollToBottom = () => {
	scrollbarRef.value!.setScrollTop('end')
}
watch(
	() => top.value,
	() => {
		scrollbarRef.value!.setScrollTop(top.value)
	}
)
watch(
	() => left.value,
	() => {
		scrollbarRef.value!.setScrollLeft(left.value)
	}
)
</script>
<style lang="less" scoped>
.m-scrollbar {
	width: 100%;
	:deep(.m-list-skeleton) {
		width: 100vw;
		.m-list-skeleton-item {
			background: linear-gradient(to left, var(--blue-500), var(--blue-100));
		}
		.m-list-skeleton-item::after {
			display: none;
		}
	}
	.m-list-skeleton + .m-list-skeleton {
		margin-top: 20px;
	}
}
.scrollbar-demo-item {
	background: burlywood;
	color: #fff;
}
</style>
