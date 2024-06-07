<!--
 * @FilePath: search.vue
 * @Author: zhangjiaqi
 * @Date: 2024-01-29 10:18:29
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2024-03-18 14:39:58
 * Copyright: 2024 xxxTech CO.,LTD. All Rights Reserved.
 * @Descripttion: 
-->
<template>
	<div class="search-demo">
		<m-search
			@focus="focus"
			@input="input"
			@change="change"
			@blur="blur"
			@enter="enter"
			@cancel="cancel"
			@clear="clear"
			immediate
			type="enter"
		>
		</m-search>
		<m-button @click="remove">清空</m-button>
		<ul>
			<li v-for="item of list" v-text="item"></li>
		</ul>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const list = ref<string[]>([])

const remove = () => (list.value = [])

const cancel = () => {
	list.value.push('cancel')
	console.log('cancel')
}

const enter = () => {
	list.value.push('enter')
	console.log('enter')
}

const change = () => {
	list.value.push('change')
	console.log('change')
}

const blur = () => {
	list.value.push('blur')
	console.log('blur')
}

const input = () => {
	list.value.push('input')
	console.log('input')
}

const focus = () => {
	list.value.push('focus')
	console.log('focus')
}

const clear = () => {
	list.value.push('clear')
	console.log('clear')
}
</script>

<style scoped>
.search-demo {
	display: flex;
	flex-flow: column nowrap;
	justify-content: flex-start;
	align-items: flex-start;
}
</style>
