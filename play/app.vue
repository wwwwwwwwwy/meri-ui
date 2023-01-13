<template>
	<div>
		<m-fileUpload ref="uploadChild" :type="'drop'" action="" drop-title="点击或将文件拖拽到此处上传"
			drop-content="支持文件类型：.xlsx、.xls " accepts=".xlsx,.xls" :limit="1" :disabled="false" @upload="uploadFile" />

		<m-fileUpload ref="uploadChild" :type="'drop'" action="" drop-title="点击或将文件拖拽到此处上传"
			drop-content="支持文件类型：.xlsx、.xls " accepts=".xlsx,.xls" :limit="1" :disabled="true" @upload="uploadFile" />

		<m-fileUpload ref="uploadChild" :type="'button'" action="" drop-title="点击或将文件拖拽到此处上传"
			drop-content="支持文件类型：.xlsx、.xls " accepts=".xlsx,.xls" :limit="1" :disabled="true" @upload="uploadFile" />
	</div>
</template>

<script setup>
import { reactive, ref } from 'vue';

const data = reactive({
	files: []
})

const uploadChild = ref(null)

const uploadFile = (arr) => {
	if (!arr.length) return;
	const arrayType = ['.xlsx', '.xls']
	if (arrayType.findIndex(item => item === arr[0].suffix) >= 0) {
		data.files = arr
	} else {
		uploadChild?.value?.files?.splice(0, 1)
		data.files = []
		$Message.error({ title: '文件类型错误' })
	}
}
</script>

<style lang="less" scoped>

</style>
