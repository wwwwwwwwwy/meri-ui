<template>
	<div style="gap: 0">
		<m-button @click="add"> add </m-button>
		<br>
		<br>
    <m-tag v-for="(item, i) in list" size="small" :color="item.color" hasPrefix @clickPrefix="del(i)"
			>小标签 {{ item.color }}
		</m-tag>
    <br>
    <br>
    <m-tag v-for="(item, i) in list" size="medium" :color="item.color" hasPrefix @clickPrefix="del(i)"
			>中标签 {{ item.color }}
		</m-tag>
		<br>
		<br>
		<m-tag v-for="(item, i) in list" size="large" :color="item.color" hasPrefix @clickPrefix="del(i)"
			>大标签 {{ item.color }}
		</m-tag>
	</div>
</template>
<script lang="ts" setup>
import { ref } from 'vue'
const getRandomColor = () => {
	const r = Math.floor(Math.random() * 255)
	const g = Math.floor(Math.random() * 255)
	const b = Math.floor(Math.random() * 255)
	return `rgb(${r},${g},${b})`
}

const list = ref(Array.from({ length: 5 }, (i, j) => ({ color: getRandomColor() })))
const add = () => {
	list.value.push({ color: getRandomColor() })
}
const del = (i: number) => {
	list.value.splice(i, 1)
}
</script>
