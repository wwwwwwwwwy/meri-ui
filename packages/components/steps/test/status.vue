<template>
	<m-steps style="margin: 0 auto" :defaultColor="false" :layout="'horizontal'">
		<m-step
			:index="0"
			status="success"
			:description="'提示文字提示文字提示文字提示文字提示文字提示文字'"
			:title="'第一次验收第一次验收第一次验收'"
			:key="1"
		></m-step>
		<m-step
			:index="1"
			status="finish"
			:description="'提示文字提示文字提示文字提示文字提示文字提示文字'"
			:title="'第二次验收'"
			:key="2"
		>
			<template #description> 我是插槽description提示文字我是插槽description提示文字</template></m-step
		>
		<m-step
			:index="2"
			status="error"
			:description="'提示文字提示文字提示文字提示文字提示文字提示文字'"
			:title="'第二次验收'"
			:key="3"
		>
			<template #title> 我是插槽title</template>
		</m-step>
	</m-steps>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'

export default defineComponent({
	setup() {
		const activities = ref([
			{
				type: 'success',
				id: '1',
				tips: '正常默认带状态的颜色',
				title: '第一次验收',
				status: 'finish'
			},
			{
				id: '2',
				tips: '完成带状态的默认颜色',
				title: '第一次验收',
				status: 'success'
			},
			{
				id: '3',
				tips: '未完成带状态的默认颜色',
				title: '第一次验收',
				status: 'error'
			}
		])
		return { activities }
	}
})
</script>
