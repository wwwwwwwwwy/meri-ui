<template>
	<div class="select">
		<section>
			<div>自定义下拉列表内容-标签</div>
			<m-select v-model="selectValue" :options="list" multiple allow-create searchable mode="tags">
				<m-option v-for="item in list" :key="item.id" :value="item.id" :label="item.name"> </m-option>
			</m-select>
		</section>
		<section>
			<div>带Tab下拉</div>
			<m-select
				v-model="selectValue1"
				clearable
				searchable
				allow-create
				mode="tags"
				:maxTagCount="5"
				:maxTagWidth="78"
				multiple
				:options="[...list2, ...list1]"
			>
			<!-- <m-option v-for="item in list1" :key="item.id" :value="item.id" :label="item.name"> </m-option> -->
				<div class="tab">
					<m-tabs :data="items" v-model="tabActive" style="margin: auto; margin-bottom: 8px"></m-tabs>
				</div>
				<section v-show="tabActive === '1'">
					<m-option v-for="item in list1" :key="item.id" :value="item.id" :label="item.name"> </m-option>
				</section>
				<section v-show="tabActive === '2'">
					<m-option v-for="item in list2" :key="item.id" :value="item.id" :label="item.name"> </m-option>
				</section>
			</m-select>
		</section>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const selectValue = ref(['1231231'])
const selectValue1 = ref(['11','aaa'])

const tabActive = ref('1')
const items = ref<any[]>([
	{
		id: '1',
		name: `专用信息`,
		disabled: false
	},
	{
		id: '2',
		name: `通用信息`,
		disabled: false
	}
])

const list = ref([
	{
		id: '123123',
		name: '选项1',
		color: '#0091ff'
	},
	{
		id: '22222',
		name: '选项2',
		color: '#237B19'
	},
	{
		id: '33333',
		name: '选项3',
		color: '#AA7803'
	}
])

const list1 = ref([
	{
		id: 'a',
		name: '专用选项1'
	},
	{
		id: 'ba',
		name: '专用选项2'
	},
	{
		id: 'asd',
		name: '专用选项3'
	}
])

const list2 = ref([
	{
		id: 'asdasd',
		name: '通用选项1'
	},
	{
		id: 'aaa',
		name: '通用选项2'
	},
	{
		id: 'zzzz',
		name: '通用选项3'
	}
])
const list3 = ref([...list1.value,...list2.value])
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
.tab {
	display: flex;
	align-items: center;
}
</style>
