<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: chenpeng chenpeng@persagy.com
 * @LastEditTime: 2024-02-21 09:48:31
-->
<template>
	<m-modal type="default" v-model:visible="drawerStatus" :title="'我是一个小弹窗'">
		<template #content>
			<div class="container">
				<div class="left">
					<m-anchor
						:sections="sections"
						:width="dataVal + 'px'"
						style="margin-right: 50px; margin-top: 20px"
						target=".right"
					>
					</m-anchor>
				</div>
				<div class="right">
					<div id="aa">基础用法测试超出隐藏tip显示</div>
					<div id="bb">固定位置</div>
					<div id="cc">大小层级设置</div>
					<div id="dd">悬浮主题设置</div>
					<div id="ee">显示背景</div>
					<div id="ff">取消侧面的轨道</div>
					<div id="gg">滚动到</div>
				</div>
			</div>
		</template>
		<template #handle>
			<m-button type="primary" size="medium">自定义按钮</m-button>
			<m-button type="default" size="medium">自定义按钮</m-button>
		</template>
	</m-modal>
	<m-button @click="drawerStatus = true">打开</m-button>
</template>

<script setup>
import { ref } from 'vue'
const sections = ref([
	{
		label: '基础用法测试超出隐藏tip显示',
		id: 'aa'
	},
	{ label: '固定位置', id: 'bb' },

	{ label: '大小层级设置', id: 'cc' },
	{ label: '悬浮主题设置', id: 'dd' },
	{ label: '显示背景', id: 'ee' },
	{ label: '取消侧面的轨道', id: 'ff' },
	{ label: '滚动到', id: 'gg' }
])
const drawerStatus = ref(false)
setTimeout(() => {
	const dom = document.querySelector('#aa')
	console.log(dom);
	dom.style.height = '500px'
}, 5000)
</script>
<style lang="less">
.container {
	width: 100%;
	height: 450px;
	margin: 0 auto;
	display: flex;
	.left {
		background-color: antiquewhite;
		width: 20%;
	}
	.right {
		width: 80%;
		overflow-y: auto;
		div {
			height: 200px;
		}
	}
}
</style>
