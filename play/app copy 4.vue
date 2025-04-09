<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<div class="container">
		<draggable v-model="list" :filter="'.undraggable'" itemKey="id">

			<template #item="{ element }">
				<div class="item" :class="['item', { 'undraggable': element.id === 0 }]">
					{{ element.id }}. {{ element.name }}
				</div>
			</template>
		</draggable>
	</div>
</template>


<script lang="ts">
import { defineComponent, h, reactive, ref } from 'vue'
import draggable from 'vuedraggable';
import _ from 'lodash'
export default defineComponent({
	components: {
		draggable
	},
	setup() {
		const list = ref([
			{
				id: 0,
				name: 'Item 0',
			},
			{
				id: 1,
				name: 'Item 1',
			},
			{
				id: 2,
				name: 'Item 2',
			}
		]);

		const checkMove = (evt: any) => {
			// 禁止索引为0（第一行）的元素拖拽
			return false;
			debugger;
			return evt.dragged.__draggable_context.index !== 0;
		};

		return { list, checkMove }


	},
});
</script>
<style>
.container {
	width: 100%;
	height: 450px;
}
</style>
