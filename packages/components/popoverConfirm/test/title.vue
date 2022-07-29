<template>
	<m-popover :effect='"light"' title='这里是描述信息' content='我是提示文字'>
		<template #content>
			<div class='content'>
				<b>设备多开：</b>设备实际开启时长多于计划时间；设备计划为关闭状态，但实际为开启状态时诊断为异常。
			</div>
			<div class='content'>
				<b>设备多开：</b>设备实际开启时长多于计划时间；设备计划为关闭状态，但实际为开启状态时诊断为异常。
			</div>
		</template>
		<template #trigger>
			<m-button>Light</m-button>
		</template>
	</m-popover>
</template>
<style lang="less">
.content {
	margin: 8px;
	font-size: 14px;
	line-height: 22px;
	color: #1b2129;
}
</style>