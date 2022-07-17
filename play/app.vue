<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-15 18:39:55
-->
<template>
	<div style="height:400px">
		<!-- <input type="text" v-model="input">
		<button @click="scrollToSelected">定位到selected</button> -->
		<!-- <m-tree
			:data="data"
			:props="{label:'name'}"
			@change="treeChange"
			:multiple="true"
			:defaultExpandAll="true"
			:indent="15"
			:lastStage="false"
			:virtual="false"
			:filter-node-method="input"
			:checkStrictly="false"
			ref="tree"
			@currentNode="currentNode"
			>
			<template v-slot:prefix="node">
				<span>.</span>
			</template>
			<template v-slot:suffix="node">
				<span>!</span>
			</template>
			<template v-slot:rowfix="node">
				<span>+</span>
			</template>
		</m-tree> -->
		<m-tree-select
			:data="data"
			:props="{label:'name'}"
			@change="treeChange"
			:multiple="true"
			:defaultExpandAll="true"
			:indent="15"
			:lastStage="false"
			:virtual="true"
			:checkStrictly="false"
			ref="tree"
			@currentChange="currentNode"
			:hasConfirm="true"
			v-model="treeSelectd"
			>
		</m-tree-select>
	</div>
</template>

<script lang="ts">
	import { defineComponent, ref,onMounted,Ref,watch } from "vue";
	import {MTree} from '../packages/components/tree/index'
	import {TreeNode} from '../packages/components/tree/src/TreeProps'
	export default defineComponent({
		setup() {
			const tree:Ref<typeof MTree> = ref(MTree)
			const data = ref([])
			const treeChange = (selected:TreeNode[],node:TreeNode)=>{
				console.log('已选中节点数组为：'+selected)
				console.log('当前节点为:'+node)
			}
			const treeSelectd:Ref<number[]> = ref([])
			const currentNode = (node:any)=>{
				console.log('当前节点为:'+node)
			}
			watch(treeSelectd,()=>{
				console.log('当前数据为:')
				console.log(treeSelectd.value)
			})
			return { data,treeChange,tree ,treeSelectd,currentNode};
		},
	});
</script>

<style lang="less" scoped>
.appmain {
	padding: 50px 100px;
	// /deep/ .m-select .inner-select {
	// 	border: none;
	// 	background: var(--gray-400);
	// }
}
</style>
