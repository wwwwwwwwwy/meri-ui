<template>
	<m-button @click="bar(true)">有进度条</m-button>
	<m-button @click="fail()">加载失败</m-button>

	<div style="width: 100%">效果预览</div>
	<div class="test">
		<div class="t1"></div>
	</div>
</template>


<script lang="ts">
import { defineComponent, onMounted } from 'vue'
import {MLoading} from "../packages/components/components"

export default defineComponent({
	setup() {
		MLoading.service({
			target: '.t1',
			fullscreen: false,
			progressBar: true,
			duration: 300
        })


        const lo


		function fail() {
			const l = MLoading.service({
				background: 'rgba(255, 255, 255, 0.8)',
				duration: 1,
				loadButton: () => {
					// l.reload();

					l.destroy()
				}
			})
		}

		return {
			bar,
			fail
		}
	}
})
</script>

<style lang="less" scoped>
.test {
	display: flex;
	width: 100%;
	flex-wrap: wrap;
	justify-content: space-between;

	div {
		width: 48%;
		height: 300px;
		border: 1px solid var(--gray-300);
		overflow: hidden;
		margin: 10px;
		border-radius: 5px;
	}
}
</style>