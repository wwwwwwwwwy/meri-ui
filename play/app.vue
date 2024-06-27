<template>
	<m-select :options="list" clearable searchable>
		<m-option v-for="item in list" :key="item" :value="item.id" :label="item.name">
			<div>
				<m-popover content="我是提示文字">
					<m-button>Light</m-button>
				</m-popover>
			</div>
		</m-option>
	</m-select>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const list = ref([{ id: '1', name: '1123123' }])
</script>

<style scoped></style>
