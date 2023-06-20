<template>
	<div class="file">
		<div class="upload-style">
			<m-image-upload
				:preview="false"
				:limit="3"
				:multiple="true"
				@upload="upload"
        @delete="upload"
				:files="files"
				action="https://gapmdev.persagy.com/api/upload/fms"
			></m-image-upload>
		</div>

		<m-file-upload
			multiple
			:limit="2"
		/>
	</div>
</template>
<script lang="ts">
import { defineComponent, ref } from 'vue'
import { FileType } from '../packages/components/imageUpload/src/ImageUploadProps'

export default defineComponent({
	setup() {
		const files = ref([
      {
        id:1,
				src: 'https://5b0988e595225.cdn.sohucs.com/images/20181008/9f396ad1d08f43bc8fdefd016ce4e1fd.jpeg',
				name: '日志',
				size: 93586,
				type: 'imgage',
				suffix: 'png',
				state: 'resolve'
			},
      {
        id:2,
				src: 'https://img.clinicmed.net/uploadimg/image/20210218/20210218102143_40107.jpg',
				name: '日志2',
				size: 93586,
				type: 'imgage',
				suffix: 'png',
				state: 'resolve'
			}
		])

		const upload = (files:any,item:FileType) => {
      console.log(item)
      files.value = files;
		}

		return { files, upload }
	}
})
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
