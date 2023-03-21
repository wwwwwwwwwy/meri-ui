<template>
	<IconMeriComponentButtonGrey :size="36"></IconMeriComponentButtonGrey>
	<m-switch v-model="value1"></m-switch>
	<m-switch v-model="value2" :loading="true" size="small"></m-switch>
</template>
  
<script lang="ts">
import { defineComponent, ref } from "vue";
import { IconMeriComponentButtonGrey } from "meri-icon";

export default defineComponent({
	components: {
		IconMeriComponentButtonGrey
	},
	setup() {
		const value1 = ref('uncheck');
		const value2 = ref('uncheck');
		return { value1, value2 };
	},
});
</script>