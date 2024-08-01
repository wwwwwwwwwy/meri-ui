<!--
 * @Autor: gaoming
 * @LastEditors: 高铭 gaoming@persagy.com
 * @LastEditTime: 2024-08-01
 * @Description: 
 * @Date: 2024-08-01
 * @FilePath: \meri-ui\packages\components\tree\test\radio-tree-lazy.vue
-->
<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: gaoming
 * @LastEditTime: 2022-09-05 16:42:00
-->
<template>
    <m-tree
      :data="data"
      ref="tree"
			lazy
			:load="load"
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
			
			{
				id: 'SP',
				name: '安防专业',
				children: [
					{
						id: 'SPNP',
						name: '巡更系统',
					},
					{
						id: 'SPVS',
						name: '视频监控系统',
					},
					{
						id: 'SPEG',
						name: '门禁系统',
					},
				]
			},
			{
				id: 'EL',
				name: '电梯专业',
			}
		]
		const load = (node,done)=>{
			console.log(node)
			setTimeout(() => {
				let mockChildren = Array(3).fill(null).map((i,index)=>({id:node.id+'-'+index,name:node.name+'-'+index}))
				console.log(mockChildren)
				done(mockChildren)
			}, 1000);
		}
		return { data,load }
	}
})
</script>

<style lang="less" scoped>
</style>
