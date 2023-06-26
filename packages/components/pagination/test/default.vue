<template>
	<div>
		<m-pagination
			background
			v-model:page-num="pageNum"
			:total="total"
			layout="total,prev,pager,next,sizes"
			@pageChange="pageChange"
			@sizeChange="sizeChange"
		></m-pagination>
		<m-button @click="changePageNum">改变页码</m-button>
	</div>
</template>

<script lang="ts">
import { defineComponent, reactive, toRefs } from 'vue'

export default defineComponent({
	setup() {
		const state = reactive({
			pageNum: 3,
			total: 10000
		})
		const changePageNum = () => {
			state.pageNum = 7
			// state.total = state.total - 10
		}
		const pageChange = (value: any) => {
			console.log(1111)
			console.log(value)
		}
		const sizeChange = () => {
			console.log(123)
		}

		return { ...toRefs(state), changePageNum, pageChange, sizeChange }
	}
})
</script>
