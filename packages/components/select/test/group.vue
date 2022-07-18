<template>
	<div class="select">
		<section>
			<div>带分组的单选</div>
			<m-select v-model="selectValue" clearable searchable>
				<m-option-group v-for="item in list" :key="item.id" :label="item.name">
					<m-option v-for="el in item.children" :key="el.id" :value="el.id" :label="el.name"></m-option>
				</m-option-group>
			</m-select>
		</section>
		<section>
			<div>带分组的多选</div>
			<m-select v-model="selectValue2" multiple clearable>
				<m-option-group v-for="item in list" :key="item.id" :label="item.name">
					<m-option v-for="el in item.children" :key="el.id" :value="el.id" :label="el.name"></m-option>
				</m-option-group>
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
				id: '11111',
				name: '分组1',
				children: [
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
					}
				]
			},
			{
				id: '2222-2',
				name: '分组2',
				children: [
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
				]
			}
		])
		const selectValue = ref()
		const selectValue2 = ref()

		const select = ref<InstanceType<typeof Select>>()
		const toggleShow = () => {
			select.value!.focus()
			// isShow.value = !isShow.value
		}
		return {
			list,
			selectValue,
			selectValue2,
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
