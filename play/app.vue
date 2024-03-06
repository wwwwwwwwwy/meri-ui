<template>
	<div class="file">
		<div class="left">
			<m-anchor :sections="state.sections" target=".right"> </m-anchor>
		</div>
		<div class="right">
			<template v-if="show">
				<div id="aaaa" style="height: 500px"><div>asdasdasd</div></div>
				<div id="bbbb" style="height: 1600px"><div>asdasd</div></div>
			</template>

		</div>
	</div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'
const show = ref(false)
const state = ref({
	sections: [
		{
			label: '基础用法测试超出隐藏tip显示',
			id: 'aaaa'
		},
		{ label: '固定位置', id: 'bbbb' },

	],
})
setTimeout(() => {
	show.value = true;
}, 2000)
</script>

<style scoped lang="less">
.file {
	width: 100%;
	height: 800px;
	display: flex;

	.left {
		width: 20%;
		height: 100%;

	}

	.right {
		height: 100%;
		width: 80%;
		overflow-y: auto;
	}
}
</style>
