<template>
	<div class="abc">
		<m-select-create ref="aaa" v-model="select" :options="options" />
	</div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const select = ref([
	{ id: 1, name: '第一个' },
	{ id: 2, name: '第二个' },
	{ id: 3, name: '第三个' }
])
const options = ref([
	{ id: 11, name: '第一个111111111111111111111111111' },
	{ id: 2, name: '第二个' },
	{ id: 3, name: '第三个' },
	{ id: 1, name: '第一个' },
	{ id: 4, name: '第二个' },
	{ id: 5, name: '第三个' },
	{ id: 6, name: '第一个' },
	{ id: 7, name: '第二个' },
	{ id: 8, name: '第三个' },
	{ id: 9, name: '第一个' },
	{ id: 10, name: '第二个' },
	{ id: 11, name: '第三个' }
])
</script>
<style lang="less" scoped>
.abc {
	height: 80vh;
	display: flex;
	align-items: center;
	justify-content: center;
}
</style>
