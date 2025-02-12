<!--
 * @Autor: gaoming
 * @LastEditors: 高铭 gaoming@persagy.com
 * @LastEditTime: 2025-02-12
 * @Description: 
 * @Date: 2025-02-12
 * @FilePath: \meri-ui\packages\components\select\test\virtualSlot.vue
-->
<template>
	<div class="select">
		<section>
			<div>开启虚拟列表的选择器</div>
			<m-select v-model="selectValue" :options="list" clearable searchable virtual :itemHeight="60">
				<template #nodeSlot="node">
					<div class="customnode" style="height: 60px;">
						<span>{{ node.name }}</span>
						<span>这是副标题</span>
					</div>
				</template>
			</m-select>
		</section>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const array = Array.from(Array(9999).keys()).map((el: number) => ({ id: el.toString(), name: el.toString() }))

const list = ref(array)

const selectValue = ref()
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
.customnode{
	height: 60px;
	display: flex;
	flex-direction: column;
	padding-top: 12px;
	span+span{
		color: #999;
		font-size: 12px;
	}
}
</style>
