<template>
	<div class="select">
		<section>
			<div>开启虚拟列表的选择器</div>
			<m-select v-model="selectValue" :options="list" multiple clearable searchable virtual> </m-select>
		</section>
	</div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import Select from '../src/Select'

export default defineComponent({
	setup() {
		const list = ref(Array.from(Array(99999).keys()))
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
</script>

<style lang="less" scoped>
.select {
	display: flex;
	justify-content: space-between;
	font-size: var(--font-m);
	& > section {
		margin-right: 20px;
		> div {
			margin-bottom: 5px;
		}
	}
}
</style>
