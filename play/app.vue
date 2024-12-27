<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: chenpeng1 chenpeng1@persagy.com
 * @LastEditTime: 2024-12-27 17:53:02
-->
<template>
	<m-tree defaultExpandAll :data="data" ref="tree" virtual :height="300"> </m-tree>
	<m-popover content="这是一个按钮">
		<m-button>11111</m-button>
	</m-popover>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, Ref, watch } from 'vue'
export default defineComponent({
	setup() {
		const data: Ref<any[]> = ref([])
		function dig(path = '0', level = 2) {
			const list: any[] = []
			for (let i = 0; i < 10; i += 1) {
				const key = `${path}-${i}55555555555555555555555555555555555555555555555555555555555555`
				const treeNode: any[][number] = {
					name: key,
					id: key
				}

				if (level > 0) {
					treeNode.children = dig(key, level - 1)
				}

				list.push(treeNode)
			}
			return list
		}
		data.value = dig()
		return { data }
	}
})
</script>

<style lang="less" scoped></style>
