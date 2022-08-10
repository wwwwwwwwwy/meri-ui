<template>
	<div class='container'>
		<m-steps
			style='margin:0 auto'
			:style='{marginTop:layoutValue=="horizontal"?"80px":""}'
			:source='activities'
			:size='sizeValue'
			:layout='layoutValue'
			:lineType='lineTypeValue'
			:category='categoryValue'
			:space='spaceValue'
		></m-steps>
		<div class='btn'>
			<p>
				<b>size：</b>
				<m-dropdown :options='sizeList' :text='sizeValue' type='button' trigger='click' @change='change' placement='bottom-end'></m-dropdown>
			</p>
			<p>
				<b>space：</b>
				<m-dropdown :options='spaceList' :text='spaceValue' type='button' trigger='click' @change='change3' placement='bottom-end'></m-dropdown>
			</p>
			<p>
				<b>layout：</b>
				<m-dropdown :options='layoutList' :text='layoutValue' type='button' trigger='click' @change='change0' placement='bottom-end'></m-dropdown>
			</p>
			<p>
				<b>lineType：</b>
				<m-dropdown :options='lineTypeList' :text='lineTypeValue' type='button' trigger='click' @change='change1' placement='bottom-end'></m-dropdown>
			</p>
			<p>
				<b>category：</b>
				<m-dropdown :options='categoryList' :text='categoryValue' type='button' trigger='click' @change='change2' placement='bottom-end'></m-dropdown>
			</p>
		</div>
	</div>
</template>

<script lang="ts">
import { defineComponent, ref, reactive, toRefs } from 'vue'

export default defineComponent({
	setup() {
		const activities = ref([
			{
				id: '1',
				tips: '提示文字',
				title: '第一次验收第一次验收第一次验收',
				icon: 'IconMeriActionLock'
			},
			{
				id: '2',
				tips: '提示文字提示文字提示文字提示文字提示文字提示文字提示文字',
				title: '第二次验收',
				icon: 'IconMeriActionHelp'
			},
			{
				id: '3',
				tips: '提示文字提示文字提示文字提示文字提示文字提示文字提示文字提示文字',
				title: '第三次验收',
				icon: 'IconMeriActionCollect'
			}
		])
		const spaceList = [
			{
				label: '20',
				key: '20'
			},
			{
				label: '30',
				key: '30'
			},
			{
				label: '40',
				key: '40'
			}
		]
		const sizeList = [
			{
				label: 'medium',
				key: 'medium'
			},
			{
				label: 'small',
				key: 'small'
			}
		]
		const layoutList = [
			{
				label: 'vertical',
				key: 'vertical'
			},
			{
				label: 'horizontal',
				key: 'horizontal'
			}
		]
		const lineTypeList = [
			{
				label: 'solid',
				key: 'solid'
			},
			{
				label: 'dashed',
				key: 'dashed'
			}
		]
		const categoryList = [
			{
				label: 'default',
				key: 'default'
			},
			{
				label: 'number',
				key: 'number'
			},
			{
				label: 'icon',
				key: 'icon'
			}
		]
		const sizeOptions = ref(sizeList)
		const layoutOptions = ref(layoutList)
		const spaceOptions = ref(spaceList)
		const lineTypeOptions = ref(lineTypeList)
		const categoryOptions = ref(categoryList)

		let sizeValue = ref(sizeOptions.value[0].label)
		let layoutValue = ref(layoutOptions.value[0].label)
		let spaceValue = ref(spaceOptions.value[0].label)
		let lineTypeValue = ref(lineTypeOptions.value[0].label)
		let categoryValue = ref(categoryOptions.value[0].label)

		const change = (data: string, obj: any) => {
			sizeValue.value = obj.label
		}
		const change0 = (data: string, obj: any) => {
			layoutValue.value = obj.label
		}
		const change1 = (data: string, obj: any) => {
			lineTypeValue.value = obj.label
		}
		const change2 = (data: string, obj: any) => {
			categoryValue.value = obj.label
		}
		const change3 = (data: string, obj: any) => {
			spaceValue.value = obj.label
		}
		return {
			activities,
			sizeList,
			spaceList,
			layoutList,
			lineTypeList,
			categoryList,
			sizeValue,
			layoutValue,
			spaceValue,
			lineTypeValue,
			categoryValue,
			change,
			change0,
			change1,
			change2,
			change3
		}
	}
})
</script>
<style lang="less" scoped>
.container {
	width: 100%;
	display: flex;
	justify-content: space-between;
	.btn {
		justify-content: flex-end;
		border-left: 1px solid #c4c9cf;
		padding-left: 24px;
	}
}
</style>