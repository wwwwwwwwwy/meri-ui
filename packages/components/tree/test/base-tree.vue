<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: gaoming
 * @LastEditTime: 2022-07-18 15:58:11
-->
<template>
    <m-tree
      :data="data"
      ref="tree"
      readonly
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
				id: 220000200903081730,
				name: '武洋',
				children: [
					{
						id: 360000201803240300,
						name: '阎秀兰',
						children: []
					}
				]
			},
			{
				id: 360000199002174140,
				name: '吕磊',
				children: [
					{
						id: 620000200612047400,
						name: '韩静',
						children: []
					}
				]
			},
			{
				id: 230000201203243900,
				name: '秦涛',
				children: [
					{
						id: 510000197804013440,
						name: '许磊',
						children: []
					},
					{
						id: 340000197007195460,
						name: '邵磊',
						children: []
					},
					{
						id: 150000201404113820,
						name: '韩敏',
						children: []
					}
				]
			}
		]
		return { data }
	}
})
</script>

<style lang="less" scoped>
</style>
