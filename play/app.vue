<template>
	<div>
		<m-fileUpload ref="uploadChild" :type="'drop'" v-model:files="list" action="" @upload="upload" drop-title="点击或将文件拖拽到此处上传"
			drop-content="支持文件类型：.xlsx、.xls " accepts=".xlsx,.xls" :limit="9" />
	</div>
</template>

<script setup>
import { ref } from "vue"
const list = ref([]);

const upload = (...args) => {

	console.log(args);
}


</script>

<style lang="less" scoped>

</style>