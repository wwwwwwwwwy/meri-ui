<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<div class="container">
		<div class="manualDeliverContainer" v-loading="loading"></div>
		<span
			><m-button
				@click="
					loading = {
						loadTextOptions: { text: '此列加载中，请稍等' },
						'element-loading-lottieName': 'ball'
					}
				"
				>Open</m-button
			></span
		>
		<span><m-button @click="loading = false">Close</m-button></span>
	</div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import _ from 'lodash'
export default defineComponent({
	components: {},
	setup() {
		const loading = ref<any>(true)

		return { loading }
	}
})
</script>
<style>
.container {
	width: 100%;
	height: 450px;

	.manualDeliverContainer {
		height: 100%;
		width: 100%;
	}
}
</style>
