<template>
	<h3>基础用法</h3>
	<m-scrollbar height="300px">
		<m-list-skeleton v-for="i in number" />
	</m-scrollbar>
	<h3>自定义用法</h3>
	<m-scrollbar :container="() => container" :content="() => content">
		<div ref="container" class="scrollbar-container">
			<div ref="content" class="scrollbar-container-content">
				<m-list-skeleton v-for="i in number * 2" />
			</div>
		</div>
	</m-scrollbar>
	<m-button @click="add">+</m-button>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const number = ref(1)
const add = () => {
	number.value += 1
}
const container = ref<HTMLElement>()
const content = ref<HTMLElement>()
</script>
<style lang="less" scoped>
.m-scrollbar {
	width: 100%;
	.m-list-skeleton + .m-list-skeleton {
		margin-top: 20px;
	}
}
.scrollbar-demo-item {
	background: burlywood;
	color: #fff;
}
.scrollbar-container {
	height: 300px;
	overflow: auto;
	scrollbar-width: none;
	&-content {
		background-color: var(--gray-300);
	}
}
</style>
