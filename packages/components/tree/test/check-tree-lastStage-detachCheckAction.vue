<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: gaoming
 * @LastEditTime: 2022-07-18 14:16:55
-->
<template>
  <m-tree
    :data="data"
    ref="tree"
    multiple
    @change="treeChange"
		checkStrictly
		lastStage
		detachCheckAction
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
