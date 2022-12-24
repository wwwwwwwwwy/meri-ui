<template>
	<div>
	  <m-pagination
		background
		:page-num="pageNum"
		:total="200"
		layout="total,prev,pager,next"
	  ></m-pagination>
	  {{ pageNum }}
	</div>
  </template>
  
  <script lang="ts">
  import { defineComponent, reactive, ref, toRefs } from "vue";
  
  export default defineComponent({
	setup() {
	

	  const pageNum = ref(1);

	  setInterval(()=>{
		debugger;
		pageNum.value = ++pageNum.value%5;
	  },1000)

	  return { pageNum };
	},
  });
  </script>
  