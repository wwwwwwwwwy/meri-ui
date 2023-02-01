<!--
 * @Author: guoxiaohuan
 * @Date: 2022-11-09 12:26:41
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2023-01-09 17:44:50
-->
<template>
	<m-tree-select multiple searchable hasConfirm :size="240" prefix="产品模块：" class="inline-block" placeholder="请选择"
		:defaultExpandAll="true" :menuSize="280" :data="productList" v-model="productCodes">
	</m-tree-select>

	<m-tree-select multiple searchable hasConfirm :size="240" prefix="产品模块：" class="inline-block" placeholder="请选择"
		:defaultExpandAll="true" :menuSize="280" :data="productList" v-model="productCodes">
	</m-tree-select>
</template>

<script setup lang="ts">import { reactive, ref } from 'vue';

const productList = ref();

const productCodes = ref();

setTimeout(() => {
	productCodes.value = ["bdtp", "iot", "iot_simulator", "paas", "cold", "energy", "fe_frame", "org", "equip_facility", "ddp", "run_diag", "common", "tenant"];
}, 3000);

setTimeout(() => {
	productList.value = [{ "id": "all", "name": "全部", "open": true, "children": [{ "id": "bdtp", "name": "BDTP服务" }, { "id": "iot", "name": "IOT平台" }, { "id": "iot_simulator", "name": "IOT数据转发和发数服务" }, { "id": "paas", "name": "Paas平台" }, { "id": "cold", "name": "冷站智控" }, { "id": "energy", "name": "能源环境与碳排放" }, { "id": "fe_frame", "name": "前端基础和框架服务" }, { "id": "org", "name": "人员与组织管理" }, { "id": "equip_facility", "name": "设备设施工程管理" }, { "id": "ddp", "name": "数据决策" }, { "id": "run_diag", "name": "运行管理" }, { "id": "common", "name": "支撑服务" }, { "id": "tenant", "name": "租赁空间运营管理" }] }];
}, 5000);

// 产品模块数据默认值
const productObj = reactive({
	productList: ref([] as any),
	productCodes: ref([] as any),
})

// 查询产品模块列表
const queryProductList = async () => {
	productObj.productList = []
	productObj.productCodes = []



}

// 事件
const emit = defineEmits<{}>()

// change
const change = (ids: any, selectNode: any) => {


}

const clear = () => {

}

const focus = () => {

}
</script>
