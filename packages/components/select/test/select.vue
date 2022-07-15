<template>
<<<<<<< HEAD
	<div class="select">
		单选选择器

		<m-select
			ref="select"
			v-model="selectValue"
			:options="list"
			:maxTagCount="10"
			:maxTagTextLength="5"
			multiple
			clearable
			searchable
		>
		</m-select>
	</div>
=======
  <m-select :options="options" :moduleValue="value"></m-select>
  <m-select disabled></m-select>
  <m-select showSearch placeholder="请输入关键字"></m-select>
>>>>>>> master
</template>

<script lang="ts">
<<<<<<< HEAD
import { defineComponent, ref } from 'vue'
import Select from '../src/Select'

export default defineComponent({
	setup() {
		const list = ref([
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
		])
		const selectValue = ref()

		const select = ref<InstanceType<typeof Select>>()
		const toggleShow = () => {
			select.value!.focus()
			// isShow.value = !isShow.value
		}
		console.log([1, 2, 3].at(-1))
		return {
			list,
			selectValue,
			toggleShow,
			select
		}
	}
})
=======
import {defineComponent, ref, reactive} from "vue";

export default defineComponent({
  setup() {
    return {
      value: ref("123456"),
      options: reactive([
        {
          name: "电脑",
          id: 1,
        },
        {
          name: "手机",
          id: 2
        },
        {
          name: "游戏",
          id: 3
        },
        {
          name: "WX",
          id: 4
        },
        {
          name: "QQ",
          id: 5
        },
      ])
    };
  },
});
>>>>>>> master
</script>

<style lang="less" scoped></style>
