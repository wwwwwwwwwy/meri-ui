<template>
	<div class="container">
		<m-collapse v-model="data" :beforeClick="beforeClick" >
			<m-collapse-item title="标题1" name="1" :icon="IconMeriComponentChevronRight">
				<div style="height: 100px; background-color: #ccc"></div>
			</m-collapse-item>
			<m-collapse-item title="标题2" name="2">内容2</m-collapse-item>
		</m-collapse>
	</div>
</template>

<script setup>
import { ref } from 'vue'
import { IconMeriComponentChevronRight } from 'meri-icon'
const data = ref(['1'])
const beforeClick = (name, data, done) => {
	setTimeout(() => {
		done()
	}, 2000)
}
</script>
<style>
.container {
	height: 200px;
}
</style>
