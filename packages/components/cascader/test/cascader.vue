<template>
	<div class="select">
		<section>
			<div>基础用法</div>
			<m-cascader
				v-model="selectValue"
				:options="options"
				:show-item-icon="false"
				:width="240"
				rangeSeparator=""
				popover-class="popoverClass"
			>
				<template #caption>
					<IconMeriActionCalendar></IconMeriActionCalendar>&nbsp;&nbsp;
				</template>
			</m-cascader>
		</section>
		<section>
			<div>前置标签</div>
			<m-cascader :options="list" caption="标签" clearable> </m-cascader>
		</section>
		<section>
			<div>带默认选中项</div>
			<m-cascader :options="list" caption="标签" clearable> </m-cascader>
		</section>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { IconMeriActionCalendar, IconMeriComponentCancel } from 'meri-icon'
const selectValue = ref('')

const list = ref([
	{
		id: '1',
		name: '选项1',
		children: [
			{
				id: '1-1',
				name: '选项1-1',
				children: [
					{
						id: '1-1-1',
						name: '选项1-1-1'
					}
				]
			},
			{
				id: '1-2',
				name: '选项1-2'
			},
			{
				id: '1-3',
				name: '选项1-3'
			}
		]
	},
	{
		id: '2',
		name: '选项2',
		children: [
			{
				id: '2-1',
				name: '选项2-1'
			},
			{
				id: '2-2',
				name: '选项2-2'
			},
			{
				id: '2-3',
				name: '选项2-3'
			}
		]
	},
	{
		id: '3',
		name: '选项3',
		children: [
			{
				id: '3-1',
				name: '选项3-1'
			},
			{
				id: '3-2',
				name: '选项3-2'
			},
			{
				id: '3-3',
				name: '选项3-3'
			}
		]
	}
])
const options: any = ref([])
function initDate() {
	for (let i = 0; i < 12; i++) {
		const month: any = { id: `${i + 1}`, name: `${i + 1}月`, children: [] }
		const children = []
		for (let j = 0; j < 31; j++) {
			const day = { id: `${i + 1}-${j + 1}`, name: `${j + 1}日` }
			if (j < 29) {
				children.push(day)
			}
			if (j === 29) {
				if (i !== 1) {
					children.push(day)
				}
			}
			if (j === 30) {
				if ([1, 3, 5, 7, 8, 10, 12].includes(i + 1)) {
					children.push(day)
				}
			}
		}
		month.children = children
		options.value.push(month)
	}
}
initDate()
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
<style lang="less">
.popoverClass .m-cascader__list-box .m-cascader__list_item {
	height: 24px;
	text-align: center;
	svg {
		display: none;
	}
}
</style>
