<template>
	<m-input-number v-model="dataVal" placeholder="输入数字" :precision="15"></m-input-number>
	<br />
	<span>{{ dataVal }}</span>
	<br />
	<span>{{ num }}</span>
</template>
<script>
export default {
	data() {
		return {
			dataVal: 0.000000013,
			num: 0.0000000013
		}
	},
	methods: {
		blur() {
			console.log('blur')
		}
	},
	watch: {
		dataVal() {
			console.log(this.dataVal)
		}
	}
}
</script>
