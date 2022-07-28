<template>
	<div class="select">
		<section>
			<div>单选选择器</div>
			<m-select v-model="selectValue" :options="list" :maxScrollHeight="500"> </m-select>
		</section>
		<section>
			<div>可搜索可清空</div>
			<m-select v-model="selectValue" :options="list" clearable searchable> </m-select>
		</section>
		<section>
			<div>前置标签</div>
			<m-select ref="select" v-model="selectValue" :options="list" prefix="标签:" clearable searchable>
			</m-select>
		</section>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const selectValue = ref('123123')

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
