<template>
	<div class="file">
		<div class="left">
			<m-anchor :sections="sections" target="#right" width="200px" :position="{ top: '100px', right: '220px' }"> </m-anchor>
		</div>
		<div class="right" id="right">
			<p id="基础用法" style="background: #246fe5;">基础用法</p>
			<div style="height: 500px;background: red;"></div>
			<p id="固定位置" style="background: #fcef7e;">固定位置</p>
			<div style="height: 900px;background: #09B3B5;"></div>
		</div>
	</div>
</template>
<script lang="ts">
import { defineComponent, reactive, toRefs } from 'vue'

export default defineComponent({
	setup() {
		const change = (file: any) => {
			console.log(file, 'file')
		}
		const changList = (arrs: Array<string>) => {
			console.log(arrs, 'urllist')
		}
		const state = reactive({
			sections: [
				{
					label: '基础用法测试超出隐藏tip显示',
					id: '基础用法'
				},
				{ label: '固定位置' },
				{ label: '大小层级设置' },
				{ label: '悬浮主题设置' },
				{ label: '显示背景' },
				{ label: '取消侧面的轨道' },
				{ label: '滚动到' }
			]
		})

		return { changList, change, ...toRefs(state) }
	}
})
</script>
<style lang="less">
* {
	box-sizing: border-box;
}
.file {
	width: 100%;
	display: flex;
	.right {
		border: 1px solid;
		flex: 1;
		height: 600px;
		overflow-y: auto;
		
	}
}
</style>
