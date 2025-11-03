<template>
	<div class="select">
	  <!-- <section>
		<div>单个日期</div>
		<m-date-picker
			showTypeSwitch
			v-model="selectValue1"
			@change="handleChange"
		></m-date-picker>
	  </section> -->
	  <section>
		<div>日期范围</div>
		<m-date-picker
			showTypeSwitch
			typeSwitchRange
			:type="type"
			v-model="selectValue2"
			v-model:typeSwitchSelected="typeSwitchSelected"
			@change="handleChange"
			:toggleRange="true"
			@typeSwitchChange="handleTypeSwitchChange"
		></m-date-picker>
	  </section>
	</div>
  </template>
  <script lang="ts">
  import {defineComponent, ref} from "vue";
  
  export default defineComponent({
	data() {
	  return {
		selectValue1: '',
		selectValue2: '2025.06.01',
		type: 'date',
		typeSwitchSelected: 'date',
	  }
	},
	computed: {
	  scopeDate() {
		let scopeObj = {
		  date: '2025.06.01-2025.06.20',
		  month: '2025.06-2026.08',
		  year: '2023-2028'
		}
		return scopeObj[this.typeSwitchSelected]
	  }
	},
	methods: {
	  handleChange(value) {
		console.log("时间变更2222", `value:${value}`, `this.selectValue1:${this.selectValue1}`);
	  },
	  handleTypeSwitchChange(value) {
		console.log("看板内类型切换：", value)
	  }
	},
	mounted() {
		// setInterval(() => {
		// 	this.type = this.type === 'daterange' ? 'date' : 'daterange';
		// 	console.log('type', this.type);
		// }, 1000);
	}
  });
  </script>
  <style
	  lang="less"
	  scoped
  >
  .select {
	display: flex;
	justify-content: space-between;
	font-size: var(--font-m);
  
	& > section {
	  margin-right: 20px;
  
	  > div {
		margin-bottom: 5px;
	  }
	}
  }
  </style>