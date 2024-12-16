<!--
 * @Autor: gaoming
 * @LastEditors: 高铭 gaoming@persagy.com
 * @LastEditTime: 2024-12-16
 * @Description: 
 * @Date: 2023-11-13
 * @FilePath: \meri-ui\packages\components\treeSelect\test\test.vue
-->
<template>
  <m-tree-select
    :data="data"
    v-model="selected"
		searchable
		clearable
		searchAsTree
		multiple
		:showParentName="false"
		prefix="执行人："
		menuSize="auto"
		panelSearchable
		virtual
  >
  </m-tree-select>
</template>


<script lang="ts">
import { defineComponent, ref,watch,Ref } from "vue";
import {TreeNode} from '../../tree/src/TreeProps'
import mockData from './tree-mock-data.json'
export default defineComponent({
  setup() {
    const data:Ref<TreeNode[]> = ref([])
    data.value = mockData
    const selected = ref([])
    watch(selected,()=>{
    })
		const nodeClick = (node: any) => {
			console.log('节点点击=====》',node)
		}
		const nodeEnter = (e,node) => {
			console.log('节点进入=====》',e,node)
		}
		const nodeLeave = (e,node) => {
			console.log('节点离开=====》',arguments)
		}
		const nodeExpand = (node)=>{
			console.log(node)
		}
		const nodeCollapse = (node)=>{
			console.log(node)
		}
    return { data,selected,
			nodeClick,
nodeEnter,
nodeLeave,nodeCollapse,nodeExpand };
  },
});
</script>