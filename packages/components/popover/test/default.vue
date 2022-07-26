<template>
	<m-popover isConfirm isCancel confirmText='确定' cancelText='取消' title='这里是描述信息' content='我是提示文字'>
		<template #content>
			<div class='span'>信息点值</div>
			<div class='span'>
				<m-search style='padding:0 8px' immediate default-value='popover'></m-search>
			</div>
		</template>
		<template #trigger>
			<m-button>Default</m-button>
		</template>
	</m-popover>
</template>
<style lang="less">
.span {
	padding: 8px;
}
</style>