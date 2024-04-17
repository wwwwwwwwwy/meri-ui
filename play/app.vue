<template>
	<div ref="modal" class="select">
		<!-- <div v-if="isShow" style="width: 100px; height: 300px"></div> -->
		<section>
			<div>单选选择器</div>
			<m-select v-model="selectValue" :teleport="modal" :beforeClickItem="beforeClick" :options="list">
			</m-select>
		</section>
		<section>
			<div>可清空</div>
			<m-select v-model="selectValue" :options="list" clearable> </m-select>
		</section>
		<section>
			<div>前置标签</div>
			<m-select ref="select" v-model="selectValue" :options="list" prefix="设备状态："> </m-select>
		</section>
	</div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
const testList = [
	{
		id: '111',
		name: '基础选项1111111111111111111111111111111111111111111111111111111111111111'
	},
	{
		id: '222',
		name: '选项2',
		disabled: true
	},
	{
		id: '333',
		name: '选项3'
	},
	{
		id: '444',
		name: '选项4'
	},
	{
		id: '555',
		name: '选项5'
	},
	{
		id: '666',
		name: '选项6'
	},
	{
		id: '777',
		name: '选项7'
	},
	{
		id: '888',
		name: '选项8'
	},
	{
		id: '999',
		name: '选项9'
	}
]
const selectValue = ref('999')
const list = ref(testList)
const isShow = ref(false)

const modal = ref(null)

const beforeClick = (el: any, done: () => void) => {
	console.log('el', el)
	done()
}

onMounted(() => {
	setTimeout(() => {
		isShow.value = true
	}, 3000)
})
</script>

<style lang="less" scoped>
.select {
	display: flex;
	justify-content: space-between;
	font-size: var(--font-m);
	& > section {
		margin-right: 20px;
		> div {
			margin-bottom: 5px;
		}
	}
}
</style>
