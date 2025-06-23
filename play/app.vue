<template>
	<m-tree-select ref="treeSelect" :data="data" v-model="selected" multiple :has-check-all="true" panel-searchable
		clearable detachHoverAction @node-click="nodeClick">
	</m-tree-select>
</template>


<script lang="ts">
import { defineComponent, ref, watch, Ref, onMounted } from "vue";
export default defineComponent({
	setup() {
		const data: Ref<any[]> = ref([])

		const nodeClick = (node: any) => {
			console.log(node)
		}
		data.value = [
			{
				"id": "SE",
				"name": "强电专业",
				"children": [
					{
						"id": "SE-SETDTF",
						"name": "变压器1",
						"children": [
							{
								"id": "SE-SETDTF",
								"name": "变压器11",
								"children": []
							},
							{
								"id": "1856957782085820418",
								"name": "名称1",
								"children": []
							},
							{
								"id": "1856957782085820418",
								"name": "名称2",
								"children": []
							}
						]
					}
				]
			}
		]
		const selected = ref([])
		watch(selected, () => {
			console.log(selected.value)
		})

		const treeSelect = ref<InstanceType<any>>()
		const checkAll = (status?: boolean) => {
			treeSelect.value!.checkAll(status)
		}


		onMounted(() => {
			console.log(treeSelect.value)

		})


		return { data, selected, checkAll, treeSelect, nodeClick };
	},
});
</script>