<template>
	<div style="height:400px">
		<input type="text" v-model="input">
		<m-tree
			:data="data"
			:props="{label:'name'}"
			@change="treeChange"
			:multiple="true"
			:defaultExpandAll="false"
			:indent="15"
			:lastStage="false"
			:virtual="false"
			:filter-node-method="input"
			:checkStrictly="false"
			ref="tree"
			@currentNode="currentNode"
			>
			<!-- <template v-slot:prefix="node">
				<span>.</span>
			</template>
			<template v-slot:suffix="node">
				<span>!</span>
			</template>
			<template v-slot:rowfix="node">
				<span>+</span>
			</template> -->
		</m-tree>
	</div>
</template>

<script lang="ts">
	import { defineComponent, ref,onMounted,Ref,watch } from "vue";
	import mockData from './data.json'
	import {MTree} from '../packages/components/tree/index'
	export default defineComponent({
		setup() {
			const tree:Ref<typeof MTree> = ref(MTree)
			const data = ref([mockData])
			const treeChange = (selected:any)=>{
				console.log(selected)
			}
			const input = ref('')
			const currentNode = (node:any)=>{
				console.log(node,99999)
			}
			return { data,treeChange,tree ,input,currentNode};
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
