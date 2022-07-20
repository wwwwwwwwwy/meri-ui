<template>
	
  <m-tree-select
    :data="data"
    v-model="selected"
		multiple
		ref="treeSelect"
  >
		<template v-slot:panelHeader>
			<div>这是头部插槽</div>
		</template>
		<template v-slot:panelFooter>
			<div>这是尾部插槽</div>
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

		const treeSelect = ref<InstanceType<typeof TreeSelect>>()
		const checkAll = (status?:boolean) =>{
			treeSelect.value!.checkAll(status)
		}
    return { data,selected,checkAll,treeSelect };
  },
});
</script>