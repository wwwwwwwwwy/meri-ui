<template>
	<div class="file">
		第一个只支持图片，第二个支持图片和PDF，第三个只支持.xls,.xlsx。
		<div class="upload-style">
			<m-fileUpload :upload="upload"></m-fileUpload>
		</div>
	</div>
</template>
<script setup lang="ts">
const upload = (item:FielType) => { 

	item.state = "resolve"
}
</script>
<style scoped lang="less">
.file {
	width: 100%;

	.upload-style {
		margin-top: 10px;
		width: 100%;
		display: flex;
		flex-direction: row;
		justify-content: space-between;

		& > * {
			margin: 0 20px;
		}
	}
}
</style>
