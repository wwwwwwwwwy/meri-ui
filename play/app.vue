<template>
	<m-input v-model="value" @clear="clear" @pressEnter="pressEnter" :maxlength="{
		length: 10,
		errorText: ' over 10'
	}" :error-text="'123123123'" :autofocus="false"> </m-input>
</template>



<script lang="ts">
import { max } from "lodash";
import { defineComponent, reactive, ref } from "vue";

export default defineComponent({
	setup() {
		const value = ref("");
		let clear = () => {
			console.log('hhh');
		}
		const pressEnter = () => {
			console.log('回车')
		}
		return { value, clear, pressEnter };
	},
});
</script>