<template>
	<div class="anchor" style="display: flex; height: 600px">
		<div class="anchor-demo">
			<m-button @click="change">修改</m-button>
			<m-anchor :sections="sections" target=".aaaa" style="margin-right: 50px; margin-top: 20px">
			</m-anchor>
		</div>
		<div class="aaaa" style="height: 600px; overflow-y: auto">
			<div v-for="item in sections" :id="item.id || item.label" style="height: 300px">{{ item.label }}</div>
		</div>
	</div>
</template>

<script setup>
import { nextTick, ref } from 'vue'

const sections = ref([
	{
		label: '基础用法测试超出隐藏tip显示',
		id: '基础用法'
	},
	{ label: '固定位置' },
	{ label: '大小层级设置' },
	{ label: '悬浮主题设置' },
	{ label: '显示背景' },
	{ label: '取消侧面的轨道' },
	{ label: '滚动到' }
])
const show = ref(true)
const change = () => {
	sections.value = [
		{
			label: '基础用法测试超出隐藏tip显示',
			id: '基础用法'
		},
		{ label: '固定位置' },
		{ label: '显示背景' },
		{ label: '滚动到' }
	]
	show.value = false
	nextTick(() => {
		show.value = true
	})
}
</script>
<style lang="less" scoped>
.anchor-demo {
	margin-left: 20px;
}
</style>
