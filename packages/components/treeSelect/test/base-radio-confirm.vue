<!--
 * @Author: 高铭 gaoming@ccl-bj.com
 * @Date: 2022-07-19 00:13:41
 * @LastEditors: 高铭 gaoming@ccl-bj.com
 * @LastEditTime: 2022-07-19 22:27:06
 * @FilePath: \meri-ui\packages\components\treeSelect\test\base-radio-confirm.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <m-tree-select
    :data="data"
    v-model="selected"
		hasConfirm
  >

  </m-tree-select>
</template>


<script lang="ts">
import { defineComponent, ref,watch,Ref } from "vue";
import {TreeNode} from '../../tree/src/TreeProps'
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
    const selected:Ref<string[]> = ref([])
		selected.value = ['360000201803240300']
    watch(selected,()=>{
      console.log(selected.value)
    })
    return { data,selected };
  },
});
</script>