<template>
	<div class="file">
		自定义上传方法
		<div class="upload-style">
			<m-fileUpload :upload="upload" @update:files="updateFiles" ref="fileUploadRef" @delete="deleteFile" :files="files"></m-fileUpload>
		</div>
	</div>
</template>
<script setup lang="ts">
import { computed, Ref } from 'vue'
import { ref } from 'vue'

const fileUploadRef = ref();
const files = ref([
	{
		src: 'https://5b0988e595225.cdn.sohucs.com/images/20181008/9f396ad1d08f43bc8fdefd016ce4e1fd.jpeg',
		name: '日志',
		size: 93586,
		type: 'image/png',
		suffix: '.png',
		state: 'resolve'
	},
	{
		src: 'https://img.clinicmed.net/uploadimg/image/20210218/20210218102143_40107.jpg',
		name: '日志2',
		size: 93586,
		type: 'image/png',
		suffix: '.png',
		state: 'resolve'
	}
])

const updateFiles = (newfiles: any) => {
	files.value = newfiles
}

const deleteFile = (newfiles: any) => {
	files.value = newfiles
}


const customUpload = (item: any) => {
	return new Promise((resolve, reject) => {
		console.log("customUpload", item)
		setTimeout(() => {
			console.log("customUpload resolve", item)
			resolve(item)
		}, 5000)
	})
}

const loadingList: any = [];


let timer: any;

const upload = (item: any) => {

	item.progress = 0;
	item.state = 'pending';

	const uploadInsaten = customUpload(item)

	loadingList.push(item);

	uploadInsaten.then(() => {
		item.state = 'resolve';
		loadingList.splice(loadingList.indexOf(item), 1)
	})


	timer = setInterval(() => {

		if (!loadingList.length) {
			clearInterval(timer)
		}

		for (const item of loadingList) {
			item.progress += 1;
		}
	}, 50)

	return item;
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

		&>* {
			margin: 0 20px;
		}
	}
}
</style>