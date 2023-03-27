<template>
	<m-steps
		style="margin: 0 auto"
		:size="'medium'"
		:layout="'horizontal'"
		:lineType="'solid'"
		:readonly="true"
		:category="'default'"
		@change="onCurChanged"
	>
		<m-step
			:index="0"
			:color="'#AD82F7'"
			:description="'提示文字提示文字提示文字提示文字提示文字提示文字'"
			:title="'第一次验收第一次验收第一次验收'"
		></m-step>
		<m-step
			:index="1"
			:description="'提示文字提示文字提示文字提示文字提示文字提示文字'"
			:title="'第二次验收'"
			:color="'#F1E05A'"
		>
			<template #description> 我是插槽description提示文字我是插槽description提示文字</template></m-step
		>
		<m-step
			:index="2"
			:description="'提示文字提示文字提示文字提示文字提示文字提示文字'"
			:title="'第二次验收'"
			:color="'#1B2129'"
		>
			<template #title> 我是插槽title</template>
		</m-step>
	</m-steps>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'

export default defineComponent({
	setup() {
		const onCurChanged = (cur: any, e: any) => {
			console.log(cur, e)
		}
		return { onCurChanged }
	}
})
</script>
