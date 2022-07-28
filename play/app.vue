<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-28 19:32:04
-->
<template>
	<div class="main">
		<MFixedOverlay></MFixedOverlay>
		<div ref="origin" class="demo-flexible-overlay-origin">1312312</div>
		<button @click="modelValue = !modelValue">{{ title }}</button>
		<Teleport to="body">
			<MFlexibleOverlay
				v-model="modelValue"
				:showArrow="true"
				:origin="origin"
				:placement="placement"
				class="custom-overlay"
				:isArrowCenter="false"
				align="end"
			>
				<div>啊实打实的aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa</div>
			</MFlexibleOverlay>
		</Teleport>
		<div class="main-h">
			<m-popover width="100px" content="default" :position="['bottom','bottom-start','top']" align="start">
				<m-button>default</m-button>
			</m-popover>
		</div>
	</div>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from 'vue'

export default defineComponent({
	components: {},
	setup() {
		const modelValue = ref(false)
		const origin = ref()
		const placement = 'right-end';
		const title = computed(() => (modelValue.value ? '隐藏' : '显示'))
		return { modelValue, origin, placement, title }
	}
})
</script>

<style lang="less">
html,
body,
#app {
	height: 100%;
	margin: 0;
}
.main {
	display: flex;
	align-items: center;
	flex-direction: column;
	height: 2000px;
	margin-top: 400px;
}
.demo-flexible-overlay-origin {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 100px;
	height: 100px;
	background: #e9edfa;
	color: #252b3a;
	margin-left: 200px;
}

.custom-overlay {
	height: 150px;
	width: 400px;
	text-align: center;
}
</style>
