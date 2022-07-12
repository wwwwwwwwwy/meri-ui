<template>
	<div style="height:400px">
		<m-tree 
			:data="data" 
			:props="{label:'name'}" 
			@change="treeChange" 
			:multiple="true" 
			:defaultExpandAll="true" 
			:indent="40"
			:lastStage="true"
			:virtual="false"
			ref="tree"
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
	import { defineComponent, ref,onMounted,Ref } from "vue";
	import mockData from './data.json'
	import {MTree} from '../packages/components/tree/index'
	export default defineComponent({
		setup() {
			const tree:Ref<typeof MTree> = ref(MTree)
			const list = ref([
				{
					id: 1,
					name: 11,
				},
				{
					id: 1,
					name: 22,
				},
				{
					id: 1,
					name: 33,
				},
			]);

			const clickItem = (...argu: any) => console.log(argu);
			const data = ref([mockData])
			const treeChange = (selected:any)=>{
				console.log(selected)
			}
			return { list, clickItem,data,treeChange,tree };
		},
	});
</script>

<style lang="less" scoped>
.appmain {
	padding: 50px 100px;
}
</style>
