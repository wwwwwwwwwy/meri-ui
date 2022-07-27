<template>
	
  <m-tree-select
    :data="data"
    v-model="selected"
		multiple
		ref="treeSelect"
  >
		<template v-slot:panelHeader>
			<div class="header">
				此处可以填加头部插槽
			</div>
		</template>
		<template v-slot:panelFooter>
			<div class="footer">
				此处可以填加尾部插槽
			</div>
		</template>
		<template v-slot:nodePrefix="node">
				<m-tag v-if="node.children.length===0" type="rejected" size="small" dot/>
		</template>
		<template v-slot:nodeSuffix="node">
			<m-tag v-if="node.children.length===0" color="#AA7803">工程</m-tag>
		</template>
		<template v-slot:rowSuffix="node">
			<m-icon type="IconBasicPlus"></m-icon>
		</template>
  </m-tree-select>
</template>


<script lang="ts">
import { defineComponent, ref,watch,Ref } from "vue";
import {TreeNode} from '../../tree/src/TreeProps'
import TreeSelect from '../src/TreeSelect'
export default defineComponent({
  setup() {
		
    const data:Ref<TreeNode[]> = ref([])
    data.value = [
			{
				id: "220000200903081730",
				name: '武洋',
				disabled: false,
				children: [
					{
						id: "360000201803240300",
						name: '阎秀兰',
						disabled: false,
						children: []
					}
				]
			},
			{
				id: "360000199002174140",
				name: '吕磊',
				disabled: false,
				children: [
					{
						id: "620000200612047400",
						name: '韩静',
						disabled: false,
						children: []
					}
				]
			},
			{
				id: "230000201203243900",
				name: '秦涛',
				disabled: false,
				children: [
					{
						id: "510000197804013440",
						name: '许磊',
						disabled: false,
						children: []
					},
					{
						id: "340000197007195460",
						name: '邵磊',
						disabled: false,
						children: []
					},
					{
						id: "150000201404113820",
						name: '韩敏',
						disabled: false,
						children: []
					}
				]
			}
		]
    const selected = ref([])
    watch(selected,()=>{
			console.log(selected.value)
    })

		
	
		
    return { data,selected };
  },
});
</script>
<style lang="less">
.header,.footer{
	display: flex;
	align-items: center;
	background-color:#D9EBFF;
	color: #666666;
	padding: 4px 15px;
	font-size: 14px;
	height: 40px;
}
</style>