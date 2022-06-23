<template>
	<div class="appmain">
		<!-- <m-dropdown type="primary" :width="200" :items="list" @itemClick="clickItem">primary </m-dropdown>

    <m-dropdown :width="200" :items="list" @itemClick="clickItem">default </m-dropdown>

    <m-dropdown type="link" :width="200" :items="list" @itemClick="clickItem">link </m-dropdown>

    <m-dropdown type="text" :width="200" :items="list" @itemClick="clickItem">text </m-dropdown>

    <m-dropdown type="primary" splitButton="true" :width="200" :items="list" @itemClick="clickItem"
      >primary + splitButton
    </m-dropdown>

    <m-dropdown :width="200" splitButton="true" :items="list" @itemClick="clickItem">default + splitButton </m-dropdown>

    <m-dropdown type="link" splitButton="true" :width="200" :items="list" @itemClick="clickItem"
      >link + splitButton
    </m-dropdown>

    <m-dropdown type="text" splitButton="true" :width="200" :items="list" @itemClick="clickItem"
      >text + splitButton
    </m-dropdown> -->
		<m-select
			v-model="selectValue"
			size="small"
			:options="list"
			style="margin-top: 200px; margin-left: 50px"
			allowClear
		>
			<template v-slot:prefix>标签：</template>
		</m-select>
	</div>
</template>

<script lang="ts">
import { defineComponent, ref, Transition } from 'vue'

export default defineComponent({
	setup() {
		const list = ref([
			{
				id: '1111',
				name: '选项1'
			},
			{
				id: '22222',
				name: '选项2'
			},
			{
				id: '33333',
				name: '选项3'
			}
		])
		const selectValue = ref()
		const clickItem = (...argu: any) => console.log(argu)

		return { list, clickItem, selectValue }
	}
})
</script>

<style lang="less" scoped></style>
