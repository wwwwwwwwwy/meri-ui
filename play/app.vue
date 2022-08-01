<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-31 22:45:16
-->
<template>
	<div class="main">
		<m-message-box v-model="modelValue" :closeOnClickModal="true"></m-message-box>
		<m-button @click="modelValue = !modelValue">打开</m-button>
	</div>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from 'vue'

export default defineComponent({
	components: {},
	setup() {
		const modelValue = ref(false)
		return { modelValue }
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

</style>
