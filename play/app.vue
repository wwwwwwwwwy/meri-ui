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
		<m-button @click="toggleShow">切换</m-button>
		<div v-if="isShow" style="width: 100px; height: 100px; background: #000"></div>
		<m-select
			ref="select"
			v-model="selectValue"
			:maxTagCount="10"
			:maxTagTextLength="5"
			multiple
			clearable
			searchable
			hasConfirm
			size="medium"
			style="margin-top: 50px; margin-left: 50px"
		>
			<template v-slot:prefix>标签：</template>
			<m-option-group v-for="item in list">
				<template #label>{{ item.name }}</template>
				<m-option v-for="el in item.children" :value="el.id" :label="el.name"></m-option>
			</m-option-group>
			<!-- <template v-slot:trigger>这里是自定义的触发器</template> -->
		</m-select>
		<!-- <button @click="scrolltoIndex">Toggle Even/Odd</button>
		<div v-bind="containerProps" style="height: 300px">
			<div v-bind="wrapperProps">
				<div v-for="item in lists" :key="item.index" style="height: 22px">Row: {{ item.data }}</div>
			</div>
		</div> -->
	</div>
</template>

<script lang="ts">
import { defineComponent, ref, Transition } from 'vue'
import Select from '../packages/components/select/src/Select'
import { useVirtualList, useToggle } from '@vueuse/core'
import { computed } from 'vue'

export default defineComponent({
	setup() {
		const [isEven, toggle] = useToggle()
		const allItems = Array.from(Array(99999).keys())
		const filteredList = computed(() => allItems.filter(i => (isEven.value ? i % 2 === 0 : i % 2 === 1)))

		const {
			list: lists,
			containerProps,
			wrapperProps,
			scrollTo
		} = useVirtualList(filteredList, {
			itemHeight: 22
		})
		const scrolltoIndex = () => {
			scrollTo(20)
		}
		const list = ref([
			{
				id: '1111',
				name: '分组1',
				children: [
					{
						id: '123123',
						name: '选项1-1'
					},
					{
						id: '22222',
						name: '选项2',
						disabled: true
					},
					{
						id: '33333',
						name: '选项3'
					},
					{
						id: '444',
						name: '选项3卡机了水电费拉卡士大夫阿萨德交付斯蒂芬库里就啊'
					},
					{
						id: '555',
						name: '选项3爱斯达克了放寒假奥斯卡的交付按时来得快积分拉卡时代峻峰拉屎的看法'
					},
					{
						id: '666',
						name: '选项3索拉卡的放假阿拉山口几顿饭阿拉山口几顿饭拉卡时代峻峰阿斯蒂芬'
					},
					{
						id: '777',
						name: '选项3索拉卡的放假阿拉山口几顿饭阿拉山口几顿饭拉卡时代峻峰阿斯蒂芬'
					},
					{
						id: '888',
						name: '选项3索拉卡的放假阿拉山口几顿饭阿拉山口几顿饭拉卡时代峻峰阿斯蒂芬'
					},
					{
						id: '999',
						name: '选项3索拉卡的放假阿拉山口几顿饭阿拉山口几顿饭拉卡时代峻峰阿斯蒂芬'
					}
				]
			},

			{
				id: '10000',
				name: '分组2',
				children: [
					{
						id: '2222-1',
						name: '选项2--分组2'
					}
				]
			}
		])
		const selectValue = ref()
		const isShow = ref(false)
		const clickItem = (...argu: any) => console.log(argu)

		const select = ref<InstanceType<typeof Select>>()
		const toggleShow = () => {
			select.value!.focus()
			// isShow.value = !isShow.value
		}
		console.log([1, 2, 3].at(-1))
		return {
			list,
			lists,
			toggle,
			wrapperProps,
			scrolltoIndex,
			containerProps,
			clickItem,
			selectValue,
			toggleShow,
			isShow,
			select
		}
	}
})
</script>

<style lang="less" scoped>
.appmain {
	padding: 50px 100px;
	// /deep/ .m-select .inner-select {
	// 	border: none;
	// 	background: var(--gray-400);
	// }
}
</style>
