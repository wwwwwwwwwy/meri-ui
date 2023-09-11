<template>
	<div>
		<m-button type="primary" @click="openModal">默认info弹框</m-button>
		<m-button type="primary" @click="openModalError" style="margin-left: 20px">默认error弹框</m-button>
		<m-button type="primary" @click="openModal1" style="margin-left: 20px">没有内容，只有标题</m-button>
		<m-button type="primary" @click="openModal2" style="margin-left: 20px">没有标题，只有内容</m-button>
	</div>
</template>

<script lang="ts" setup>
import MMessageBox from '../index'
const openModal = () => {
	MMessageBox({
		title: '我是一个小弹窗',
		customClass: 'customClass',
		message: `This is a message. 弹窗最小高度144px，最大高度166px (即3行文字，文案最多不超过3行)his is a message. 弹窗最小高度144px，最大高度166px (即3行文字，文案最多不超过3行)`
	})
		.then(() => {})
		.catch(() => {})
}

const openModalError = () => {
	MMessageBox({
		type: 'danger',
		title: '默认的警告弹窗',
		customClass: 'customClass',
		confirmButtonText: '删除',
		message: `警告警告...`
	})
		.then(() => {})
		.catch(() => {})
}

const openModal1 = () => {
  MMessageBox({
		title: '只有标题',
		customClass: 'customClass',
		message: ``
	})
		.then(() => {})
		.catch(() => {})
}
const openModal2 = () => {
  MMessageBox({
		title: '',
		customClass: 'customClass',
		message: `这个弹窗没有标题，只有内容`
	})
		.then(() => {})
		.catch(() => {})
}
</script>
<style lang="less" scoped></style>
