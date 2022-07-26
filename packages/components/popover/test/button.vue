<template>
	<m-popover
		isConfirm
		isCancel
		isNotification
		notificationText='确定删除“工作日晴天夏季”？'
		confirmText='确定'
		cancelText='取消'
		iconType='info'
		@cancelEvent='Cancel'
		@confirmEvent='Confirm'
		@deleteEvent='Delete'
	>
		<template #trigger>
			<m-button>Info</m-button>
		</template>
	</m-popover>
	<m-popover
		isCancel
		isDelete
		isNotification
		notificationText='确定删除“工作日晴天夏季”？'
		cancelText='取消'
		deleteText='删除'
		iconType='warning'
		@cancelEvent='Cancel'
		@confirmEvent='Confirm'
		@deleteEvent='Delete'
	>
		<template #trigger>
			<m-button>Warning</m-button>
		</template>
	</m-popover>
</template>


<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
	setup() {
		const Cancel = (e: any) => {
			console.log('我是默认按钮呀!', e)
		}
		const Confirm = (e: any) => {
			console.log('我是确定按钮呀!', e)
		}
		const Delete = (e: any) => {
			console.log('我是删除按钮呀!', e)
		}
		return { Cancel, Confirm, Delete }
	}
})
</script>