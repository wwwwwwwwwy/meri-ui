<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: gaoming
 * @LastEditTime: 2022-07-22 15:55:02
-->
<template>
  <m-tree
    :data="data"
    ref="tree"
    multiple
    @change="treeChange"
		v-model="selected"
  >

  </m-tree>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, Ref, watch } from 'vue'
import {TreeNode} from '../src/TreeProps'
export default defineComponent({
	setup() {
		const data:Ref<TreeNode[]> = ref([])
		// data.value = [
		// 	{
		// 		id: "220000200903081730",
		// 		name: '武洋',
		// 		disabled: false,
		// 		children: [
		// 			{
		// 				id: "360000201803240300",
		// 				name: '阎秀兰',
		// 				disabled: false,
		// 				children: []
		// 			}
		// 		]
		// 	},
		// 	{
		// 		id: "360000199002174140",
		// 		name: '吕磊',
		// 		disabled: false,
		// 		children: [
		// 			{
		// 				id: "620000200612047400",
		// 				name: '韩静',
		// 				disabled: false,
		// 				children: []
		// 			}
		// 		]
		// 	},
		// 	{
		// 		id: "230000201203243900",
		// 		name: '秦涛',
		// 		disabled: false,
		// 		children: [
		// 			{
		// 				id: "510000197804013440",
		// 				name: '许磊',
		// 				disabled: false,
		// 				children: []
		// 			},
		// 			{
		// 				id: "340000197007195460",
		// 				name: '邵磊',
		// 				disabled: false,
		// 				children: []
		// 			},
		// 			{
		// 				id: "150000201404113820",
		// 				name: '韩敏',
		// 				disabled: false,
		// 				children: []
		// 			}
		// 		]
		// 	}
		// ]
		data.value =  [
        {
          id: '9', name: '顶级', open: true, checked: 'uncheck',
          children: [
            {
              id: '1', name: '一级1', open: true, checked: 'uncheck',
              children: [
                { id: '12', name: '一二级2', checked: 'uncheck' },
                { id: '121', name: '一二级3', checked: 'uncheck' },
                { id: '122', name: '一二级4', checked: 'uncheck' },
                {
                  id: '1321', name: '二级1', open: true, checked: 'uncheck',
                  children: [
                    { id: '13', name: '二三级2', checked: 'uncheck' },
                    { id: '131', name: '二三级3', checked: 'uncheck' },
                    { id: '132', name: '二三级4', checked: 'uncheck' },
                  ]
                }
              ]
            },
            {
              id: '2', name: '一级2', open: true, checked: 'uncheck',
              children: [
                { id: '222', name: '二二级2', checked: 'uncheck', disabled: true },
                { id: '2221', name: '二二级1', checked: 'uncheck' },
                { id: '2222', name: '二二级3', checked: 'uncheck' }
              ]
            },
            {
              id: '3', name: '一级3', open: true, checked: 'uncheck',
              children: [
                { id: '3220', name: '三二级0', checked: 'uncheck' },
                { id: '3221', name: '三二级1', checked: 'uncheck' },
                { id: '322', name: '三二级2', checked: 'uncheck' }
              ]
            }
          ]
        }
      ]
		const treeChange = (selectedList:number[],selected:TreeNode) => {
      console.log(selectedList)
      console.log(selected)
    }

		const selected:Ref<string[]> = ref([])
		selected.value = ['12']
		return { data, treeChange,selected }
	}
})
</script>

<style lang="less" scoped>
</style>
