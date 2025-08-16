<template>
	<m-input-num v-model="dataVal3" placeholder="输入数字" :precision="3"></m-input-num>
	{{ dataVal3 }}
  </template>
  <script>
  export default {
	data() {
	  return {
		dataVal: '',
		dataVal1: '',
		dataVal2: '',
		dataVal3: '',
	  };
	},
	methods:{
	  blur(){
		console.log('blur')
	  }
	},
	watch:{
	  dataVal(){
		console.log(this.dataVal);
	  }
	}
  }
  </script>