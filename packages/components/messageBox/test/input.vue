<template>
	<div>
    aaaa
		<m-button> 123123</m-button>
	</div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'

export default defineComponent({
	setup() {
		const value = ref('')
		let clear = () => {
			console.log('hhh')
		}
		return { value, clear }
	}
})
</script>
