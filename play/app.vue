<template>
	<m-input v-model="value" clearable :prependSuffixWidth="100" :appendSuffixHeight="100" >
	  <template #prepend> http:// </template>
	  <template #append> .com </template>
	</m-input>
  </template>
  
  
  
  <script lang="ts">
  import { defineComponent, ref } from "vue";
  
  export default defineComponent({
	setup() {
	  const list = ref([
		{
		  key: 1,
		  label: 11,
		},
		{
		  key: 1,
		  label: 22,
		},
		{
		  key: 1,
		  label: 33,
		},
	  ]);
	  const value = ref("");
	  return { value,list };
	},
  });
  </script>
  
  
  <style lang="less" scoped>
  .icon {
	cursor: pointer;
  }
  </style>
  