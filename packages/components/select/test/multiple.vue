<template>
	<div class="select">
		<section>
			<div>基础多选tempalte风格</div>
			<m-select v-model="selectValue" :options="list" multiple clearable searchable>
				<m-option v-for="item in list" :key="item.id" :value="item.id" :label="item.name">
					{{ `自定义${item.name}` }}
				</m-option>
			</m-select>
		</section>
		<section>
			<div>回显tag模式</div>
			<m-select
				v-model="selectValue"
				:options="list"
				mode="tags"
				:maxTagCount="2"
				:maxTagTextLength="2"
				multiple
				clearable
			>
			</m-select>
		</section>
		<section>
			<div>禁用状态</div>
			<m-select ref="select" v-model="selectValue" multiple :options="list" prefix="标签:" clearable disabled>
			</m-select>
		</section>
	</div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import Select from '../src/Select'

export default defineComponent({
	setup() {
		const list = ref([
			{
				id: '123123',
				name: '选项1-1'
			},
			{
				id: '22222',
				name: '选项2',
				disabled: true
			},
			{
				id: '33333',
				name: '选项3'
			},
			{
				id: '444',
				name: '选项3卡机了水电费拉卡士大夫阿萨德交付斯蒂芬库里就啊'
			},
			{
				id: '555',
				name: '选项3爱斯达克了放寒假奥斯卡的交付按时来得快积分拉卡时代峻峰拉屎的看法'
			},
			{
				id: '666',
				name: '选项3索拉卡的放假阿拉山口几顿饭阿拉山口几顿饭拉卡时代峻峰阿斯蒂芬'
			},
			{
				id: '777',
				name: '选项3索拉卡的放假阿拉山口几顿饭阿拉山口几顿饭拉卡时代峻峰阿斯蒂芬'
			},
			{
				id: '888',
				name: '选项3索拉卡的放假阿拉山口几顿饭阿拉山口几顿饭拉卡时代峻峰阿斯蒂芬'
			},
			{
				id: '999',
				name: '选项3索拉卡的放假阿拉山口几顿饭阿拉山口几顿饭拉卡时代峻峰阿斯蒂芬'
			}
		])
		const selectValue = ref()

		const select = ref<InstanceType<typeof Select>>()
		const toggleShow = () => {
			select.value!.focus()
			// isShow.value = !isShow.value
		}
		console.log([1, 2, 3].at(-1))
		return {
			list,
			selectValue,
			toggleShow,
			select
		}
	}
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
