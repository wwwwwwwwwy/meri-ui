<template>
	<div class="select">
		<section>
			<div>覆盖样式自定义触发器</div>
			<m-select class="custom-select" v-model="selectValue" :size="120" :options="list" multiple> </m-select>
		</section>
		<section>
			<div>完全自定义触发器</div>
			<m-select v-model="selectValue2" :options="list" multiple>
				<template #trigger="scope">
					<m-button>点我打开下拉面板</m-button>
					<span v-for="item in scope.list" :key="item.id" class="select-item">{{ item.name }}</span>
				</template>
			</m-select>
		</section>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const selectValue = ref()
const selectValue2 = ref()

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
		name: '选项3爱斯达克了放寒假奥斯卡的交付按时来得快积分拉卡时代峻峰的看法'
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
	flex-grow: 1;
	&-item {
		display: inline-block;
		padding: 3px 5px;
		border-radius: 3px;
		background-color: var(--gray-400);
		margin: 5px 5px;
	}
	& > section {
		margin-right: 20px;
		flex-basis: 50%;
		> div {
			margin-bottom: 5px;
		}
	}
}
.custom-select {
	:deep(.m-select-inner) {
		border: none;
		background: var(--gray-200);
	}
}
</style>
