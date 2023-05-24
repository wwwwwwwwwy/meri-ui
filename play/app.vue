<template>
	<div class="abc">
		<m-select-create ref="aaa" v-model="select" :options="options" />
		<m-select-create ref="aaa" v-model="select1" :options="options" :multiple="false" />
		<m-select-create ref="aaa" v-model="select2" :options="options" :multiple="false" panelHeader />
	</div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const select = ref([
	{ id: 1, name: '11111111111111111111111111111' },
	{ id: 2, name: '2222222222222222222' }
])

const select1 = ref(7)
const select2 = ref(6)
const options = ref([
	{ id: 1, name: '11111111111111111111111111111' },
	{ id: 2, name: '2222222222222222222' },
	{ id: 3, name: '33333333333333333' },
	{ id: 4, name: '3444444444444444' },
	{ id: 5, name: '5555555555' },
	{ id: 6, name: '666666666' },
	{ id: 7, name: '7' },
	{ id: 8, name: '8' },
	{ id: 9, name: '9' },
	{ id: 10, name: '10' },
	{ id: 11, name: '11' }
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
