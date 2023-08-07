<!--
 * @Autor: gaoming
 * @LastEditors: 高铭 gaoming@persagy.com
 * @LastEditTime: 2023-08-07
 * @Description: 
 * @Date: 2023-08-07
 * @FilePath: \meri-ui\packages\components\tree\test\check-tree-hideCheckbox.vue
-->
<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: gaoming
 * @LastEditTime: 2022-07-29 15:34:20
-->
<template>
  <m-tree
    :data="data"
    ref="tree"
    multiple
    @change="treeChange"
  >

  </m-tree>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, Ref, watch } from 'vue'
import {TreeNode} from '../src/TreeProps'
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
						hideCheckbox:true,
						children: [
							{
								id: 'SDCU',
								obj_code: 'SDCU',
								hideCheckbox:true,
								name: '强电人防控制模块'
							}
						]
					},
					{
						id: 'SELT',
						name: '照明系统',
						hideCheckbox:true,
						children: [
							{
								id: 'LTCU',
								obj_code: 'LTCU',
								hideCheckbox:true,
								name: '照明控制模块'
							},
							{
								id: 'LTLT',
								obj_code: 'LTLT',
								hideCheckbox:true,
								name: '照明灯具'
							},
							{
								id: 'LTCC',
								obj_code: 'LTCC',
								hideCheckbox:true,
								name: '照明回路'
							},
							{
								id: 'LTLG',
								obj_code: 'LTLG',
								hideCheckbox:true,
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
		const treeChange = (selectedList:number[],selected:TreeNode) => {
      console.log(selectedList)
      console.log(selected)
    }
		return { data, treeChange }
	}
})
</script>

<style lang="less" scoped>
</style>
