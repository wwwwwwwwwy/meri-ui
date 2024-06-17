<template>
	<m-popover content="我是提示文字" trigger="click">
		<template #content>
			<div id="qiantao" class="fcc">
				<m-popover content="点击我不会关闭外层Popover" trigger="click" append-to="#qiantao">
					<span>点我打开新Popover</span>
				</m-popover>
			</div>
		</template>
		<m-button>click</m-button>
	</m-popover>
</template>

<script lang="ts" setup></script>
<style lang="less">
#qiantao {
	color: blue;
	cursor: pointer;
	height: 300px;
	display: flex;
	align-items: center;

}
</style>
