<!--
 * @Autor: gaoming
 * @LastEditors: 高铭 gaoming@persagy.com
 * @LastEditTime: 2023-07-06
 * @Description: 
 * @Date: 2023-07-06
 * @FilePath: \meri-ui\packages\components\treeSelect\test\base-check-disabled.vue
-->
<template>
  <m-tree-select
    :data="data"
    v-model="selected"
		multiple
		ref="treeSelect"
  >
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
				id: 'SE',
				name: '强电专业',
				children: [
					{
						id: 'SESD',
						name: '强电人防系统',
						disabled:true,
						children: [
							{
								id: 'SDCU',
								obj_code: 'SDCU',
								name: '强电人防控制模块士大夫随风倒'
							},
							{
								id: 'LTCU',
								obj_code: 'LTCU',
								disabled:true,
								name: '照明控制模块'
							},
						]
					},
					{
						id: 'SELT',
						name: '照明系统',
						uncheckable:true,
						children: [
							{
								id: 'LTLT',
								obj_code: 'LTLT',
								name: '照明灯具'
							},
							{
								id: 'LTCC',
								obj_code: 'LTCC',
								name: '照明回路'
							},
							{
								id: 'LTLG',
								obj_code: 'LTLG',
								name: '照明灯组'
							}
						]
					}
				]
			},
			{
				id: 'LT',
				name: '照明专业',
				children: []
			},
			{
				id: 'FG',
				name: '燃气专业',
				children: []
			},
		]
    const selected:Ref<string[]> = ref([])
    watch(selected,()=>{
      console.log(selected.value)
    })
		selected.value = []
		const treeSelect = ref<InstanceType<typeof TreeSelect>>()
		const checkAll = (status?:boolean) =>{
			treeSelect.value!.checkAll(status)
		}
    return { data,selected,checkAll,treeSelect };
  },
});
</script>