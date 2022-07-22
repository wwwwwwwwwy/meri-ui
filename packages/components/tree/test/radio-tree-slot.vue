<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: gaoming
 * @LastEditTime: 2022-07-21 11:49:45
-->
<template>
    <m-tree
      :data="data"
      ref="tree"
			lastStage
    >
		<template v-slot:nodePrefix="node">
				<m-tag v-if="node.children.length===0" type="rejected" size="small" dot/>
		</template>
		<template v-slot:nodeSuffix="node">
			<m-tag v-if="node.children.length===0" color="#AA7803">工程</m-tag>
		</template>
		<template v-slot:rowSuffix="node">
			<m-icon type="IconBasicPlus"></m-icon>
		</template>
    </m-tree>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, Ref, watch } from 'vue'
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
		return { data }
	}
})
</script>

<style lang="less" scoped>
</style>
