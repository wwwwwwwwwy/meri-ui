<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<div class="container" style="width: 1200px">
		<!-- <m-table :columns="list" :dataSource="data" :setting="true" :checkbox="true"> </m-table> -->
		<div class="one">
			<div class="two">
				内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容内容
			</div>
		</div>
	</div>
</template>

<script lang="ts">
import { defineComponent, h, reactive, ref } from 'vue'
import _ from 'lodash'
export default defineComponent({
	components: {},
	setup() {
		const drawerStatus = ref<boolean>(false)
		const data = ref(
			[
				{
					id: 'Vo32010500036440c432830442c9b1f4f8b9c65bcafe',
					loadCode: 'FZGD4AA15-4_1073',
					loadName: 'DSY1-4AA15-4-B1-F9-1,2商业防火分区商铺用电',
					loadStatus: 1,
					loadStatusStr: null,
					loadType: '5',
					meterCode: '1073',
					meterRatio: 1,
					relItem: null,
					itemLoadRelList: null,
					validData: '一直生效',
					disable: false,
					operate: '123'
				},
				{
					id: 'Vo32010500036f68f345a3524fd3be3029143e5c1681',
					loadCode: 'FZGD4AA19-7_1169',
					loadName: 'DSY1-4AA19-7-B1-F9-1,2商业防火分区商铺用电2',
					loadStatus: 1,
					loadStatusStr: null,
					loadType: '5',
					meterCode: '1169',
					meterRatio: 1,
					relItem: null,
					itemLoadRelList: null,
					validData: '一直生效',
					disable: false,
					operate: '123'
				},
				{
					id: 'Vo32010500031df2a134d07b44bfa15b04caf352f1c0',
					loadCode: 'FZGD4AA25-8_1126',
					loadName: 'DSY1-4AA25-8-B2层北侧预留小鹏充电',
					loadStatus: 1,
					loadStatusStr: null,
					loadType: '5',
					meterCode: '1126',
					meterRatio: 1,
					relItem: null,
					itemLoadRelList: null,
					validData: '一直生效',
					disable: false,
					operate: '123'
				},
				{
					id: 'Vo320105000326f79fd32fbf4e26a54ad50dd0123be9',
					loadCode: 'FZGD4AA30-1_1089',
					loadName: 'DSY1-4AA30-1-4#电井商铺用电',
					loadStatus: 1,
					loadStatusStr: null,
					loadType: '5',
					meterCode: '1089',
					meterRatio: 1,
					relItem: null,
					itemLoadRelList: null,
					validData: '一直生效',
					disable: false,
					operate: '123'
				},
				{
					id: 'Vo3201050003d518dd5797204930a8dc017e95cc8653',
					loadCode: 'FZGD4AA31-1_1087',
					loadName: 'DSY1-4AA31-1-3#电井商铺用电',
					loadStatus: 1,
					loadStatusStr: null,
					loadType: '5',
					meterCode: '1087',
					meterRatio: 1,
					relItem: null,
					itemLoadRelList: null,
					validData: '一直生效',
					disable: false,
					operate: '123'
				},
				{
					id: 'Vo32010500039a31669cf2fa495a96227095260dfaf2',
					loadCode: 'FZGD4AA38-1_1178',
					loadName: 'DSY1-4AA38-1-5#电井商铺用电',
					loadStatus: 1,
					loadStatusStr: null,
					loadType: '5',
					meterCode: '1178',
					meterRatio: 1,
					relItem: null,
					itemLoadRelList: null,
					validData: '一直生效',
					disable: false,
					operate: '123'
				},
				{
					id: 'Vo32010500036e9c1577693a4bc28736bb7fda0ea380',
					loadCode: 'FZGD4AA39-1_1180',
					loadName: 'DSY1-4AA39-1-6#电井商铺用电',
					loadStatus: 1,
					loadStatusStr: null,
					loadType: '5',
					meterCode: '1180',
					meterRatio: 1,
					relItem: null,
					itemLoadRelList: null,
					validData: '一直生效',
					disable: false,
					operate: '123'
				},
				{
					id: 'Vo3201050003873469c58bbe4e5cb029f9a4a29203f0',
					loadCode: 'FZGD4AA4-1_1003',
					loadName: 'DSY1-4AA4-1-1#电井商铺用电',
					loadStatus: 1,
					loadStatusStr: null,
					loadType: '5',
					meterCode: '1003',
					meterRatio: 1,
					relItem: null,
					itemLoadRelList: null,
					validData: '一直生效',
					disable: false,
					operate: '123'
				},
				{
					id: 'Vo3201050003704c3eb2deb64b1e9636e5d6fa803e87',
					loadCode: 'FZGD4AA41-5_1195',
					loadName: 'DSY1-4AA41-5-B2层北侧预留蔚来充电',
					loadStatus: 1,
					loadStatusStr: null,
					loadType: '5',
					meterCode: '1195',
					meterRatio: 1,
					relItem: null,
					itemLoadRelList: null,
					validData: '一直生效',
					disable: false,
					operate: '123'
				},
				{
					id: 'Vo3201050003a335aae1b810446cbc736ae652b20168',
					loadCode: 'FZGD4AA42-7_1202',
					loadName: 'DSY1-4AA42-7-B2层北侧预留小鹏充电',
					loadStatus: 1,
					loadStatusStr: null,
					loadType: '5',
					meterCode: '1202',
					meterRatio: 1,
					relItem: null,
					itemLoadRelList: null,
					validData: '一直生效',
					disable: false,
					operate: '123'
				},
				{
					id: 'Vo32010500038761d787955a46609122325cbe1820b0',
					loadCode: 'FZGD4AA5-1_1005',
					loadName: 'DSY1-4AA5-1-4#电井商铺用电',
					loadStatus: 1,
					loadStatusStr: null,
					loadType: '5',
					meterCode: '1005',
					meterRatio: 1,
					relItem: null,
					itemLoadRelList: null,
					validData: '一直生效',
					disable: false,
					operate: '123'
				},
				{
					id: 'Vo3201050003346fa3766a474103ae10b180335779ad',
					loadCode: 'FZGD4AA55-6_1280',
					loadName: 'DSY1-4AA55-6-B2层北侧预留小鹏充电',
					loadStatus: 1,
					loadStatusStr: null,
					loadType: '5',
					meterCode: '1280',
					meterRatio: 1,
					relItem: null,
					itemLoadRelList: null,
					validData: '一直生效',
					disable: false,
					operate: '123'
				},
				{
					id: 'Vo3201050003b03524ca0cb8407796749fa9b1767220',
					loadCode: 'FZGD4AA58-9_1260',
					loadName: 'DSY1-4AA58-9-B2层北侧预留蔚来充电',
					loadStatus: 1,
					loadStatusStr: null,
					loadType: '5',
					meterCode: '1260',
					meterRatio: 1,
					relItem: null,
					itemLoadRelList: null,
					validData: '一直生效',
					disable: false,
					operate: '123'
				},
				{
					id: 'Vo32010500035043a7c16c1a41b89c6d7f7b76eed924',
					loadCode: 'FZGD4AA61-1_1243',
					loadName: 'DSY1-4AA61-1-7#电井商铺用电',
					loadStatus: 1,
					loadStatusStr: null,
					loadType: '5',
					meterCode: '1243',
					meterRatio: 1,
					relItem: null,
					itemLoadRelList: null,
					validData: '一直生效',
					disable: false,
					operate: '123'
				},
				{
					id: 'Vo3201050003b0d82a4a32634e1080deeff4a5a79e9b',
					loadCode: 'FZGD4AA62-1_1241',
					loadName: 'DSY1-4AA62-1-8#电井商铺用电',
					loadStatus: 1,
					loadStatusStr: null,
					loadType: '5',
					meterCode: '1241',
					meterRatio: 1,
					relItem: null,
					itemLoadRelList: null,
					validData: '一直生效',
					disable: false,
					operate: '123'
				},
				{
					id: 'Vo32010500036e647ac134dc45099d63d031fae3d5de',
					loadCode: 'FZGD4AA9-9_1031',
					loadName: 'DSY1-4AA9-9-B2层北侧预留蔚来充电',
					loadStatus: 1,
					loadStatusStr: null,
					loadType: '5',
					meterCode: '1031',
					meterRatio: 1,
					relItem: null,
					itemLoadRelList: null,
					validData: '一直生效',
					disable: false,
					operate: '123'
				},
				{
					id: 'Vo320105000343c1c1c6b75c484cb19dcd224a4337de',
					loadCode: 'FZGD5AA19-1_2164',
					loadName: 'DSY2-5AA19-1-B1层下沉广场区域右侧商铺用电3',
					loadStatus: 1,
					loadStatusStr: null,
					loadType: '5',
					meterCode: '2164',
					meterRatio: 1,
					relItem: null,
					itemLoadRelList: null,
					validData: '一直生效',
					disable: false,
					operate: '123'
				},
				{
					id: 'Vo3201050003b04dde2961a544708534c02950754486',
					loadCode: 'FZGD5AA19-2_2165',
					loadName: 'DSY2-5AA19-2-B1层下沉广场区域北侧商铺用电2',
					loadStatus: 1,
					loadStatusStr: null,
					loadType: '5',
					meterCode: '2165',
					meterRatio: 1,
					relItem: null,
					itemLoadRelList: null,
					validData: '一直生效',
					disable: false,
					operate: '123'
				},
				{
					id: 'Vo320105000338882b18a05a4f70a8a14916c7a2fe9a',
					loadCode: 'FZGD5AA20-3_2160',
					loadName: 'DSY2-5AA20-3-B1层下沉广场区域南侧商铺用电1',
					loadStatus: 1,
					loadStatusStr: null,
					loadType: '5',
					meterCode: '2160',
					meterRatio: 1,
					relItem: null,
					itemLoadRelList: null,
					validData: '一直生效',
					disable: false,
					operate: '123'
				},
				{
					id: 'Vo32010500033b0e8eaf45ce4c71bf4a85b42e436def',
					loadCode: 'FZGD5AA20-4_2161',
					loadName: 'DSY2-5AA20-4-B1层下沉广场区域南侧商铺用电2',
					loadStatus: 1,
					loadStatusStr: null,
					loadType: '5',
					meterCode: '2161',
					meterRatio: 1,
					relItem: null,
					itemLoadRelList: null,
					validData: '一直生效',
					disable: false,
					operate: '123'
				}
			].slice(0, 1000)
		)

		const list = ref([
			{ dataIndex: 'loadName', fixed: 'left', title: '负载名称', ellipsis: true, weight: 1 },
			{ dataIndex: 'loadCode', fixed: 'center', title: '负载编码', ellipsis: true, weight: 1 },
			{ dataIndex: 'meterCode', fixed: 'center', title: '关联仪表号', ellipsis: true, width: 110 },
			{ dataIndex: 'meterRatio', fixed: 'center', title: '仪表变比', ellipsis: true, width: 100 },
			{ dataIndex: 'validData', fixed: 'right', title: '有效期', ellipsis: true, width: 100 },
			{ dataIndex: 'operate', fixed: 'right', title: '操作', ellipsis: true, width: 100 }
		])

		const openDrawer = () => {
			drawerStatus.value = true
		}

		const closeDrawer = () => {
			drawerStatus.value = false
		}
		return { list, data, drawerStatus, openDrawer, closeDrawer }
	}
})
</script>
<style>
.one {
	display: block;
	height: 500px;
	width: 300px;
	border: 1px solid blue;
	overflow: scroll;
}

.two {
	display: block;
	height: 800px;
	width: 400px;
	border: 1px solid red;
}

.container {
	width: 100%;
	height: 450px;
}

.m-drawer-container {
	max-width: none !important;
}
</style>
