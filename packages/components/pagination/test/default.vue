<template>
	<div>
		<m-pagination
			background
			v-model:page-num="pageNum"
			:total="total"
			layout="total,prev,pager,next,sizes"
			@pageChange="pageChange"
		></m-pagination>
		<m-pagination
			background
			:pagerCount="5"
			:page-num="pageNum"
			:total="200"
			layout="total,prev,pager,next"
		></m-pagination>
		<m-pagination
			background
			:pagerCount="10"
			:page-num="pageNum"
			:total="200"
			layout="total,prev,pager,next"
		></m-pagination>
		<m-button @click="changePageNum">改变页码</m-button>
	</div>
</template>

<script lang="ts">
import { defineComponent, reactive, toRefs } from 'vue'

export default defineComponent({
	setup() {
		const state = reactive({
			pageNum: 1,
      total:200
		})
		const changePageNum = () => {
			state.pageNum = 7
      // state.total = state.total - 10
		}
		const pageChange = (value:any) => {
			console.log(value)
		}
		return { ...toRefs(state), changePageNum, pageChange }
	}
})
</script>
