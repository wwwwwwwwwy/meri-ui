<!--
 * @Author: guoxiaohuan
 * @Date: 2023-09-22 11:36:15
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2023-10-24 19:52:15
 * @Description: 
-->
<template>
	<div>
		<m-modal type="default" v-model:visible="show" :title="'我是一个小弹窗'" @close="close" align-center>
			<template #content>
				<div>
					高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜
				</div>
			</template>
			<template #footer>
				<m-button type="default" @click.stop="closeModals">取消</m-button>
				<m-button type="primary" @click.stop="closeModals">确定</m-button>
			</template>
		</m-modal>
		<m-modal
			type="default"
			v-model:visible="show1"
			:title="'我是一个小弹窗'"
			@close="close1"
			align-center
			topY="20%"
		>
			<template #content>
				<div>123</div>
			</template>
			<template #footer>
				<m-button type="default" @click.stop="closeModals1">取消</m-button>
				<m-button type="primary" @click.stop="closeModals1">确定</m-button>
			</template>
		</m-modal>
		<m-modal
			type="default"
			v-model:visible="show2"
			:title="'我是一个小弹窗'"
			@close="close2"
			align-center
			height="600"
		>
			<template #content>
				<div>
					高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜
				</div>
			</template>
			<template #footer>
				<m-button type="default" @click.stop="closeModals2">取消</m-button>
				<m-button type="primary" @click.stop="closeModals2">确定</m-button>
			</template>
		</m-modal>
		<m-button type="primary" @click="openModals" style="margin-right: 20px">默认元素撑开</m-button>
		<m-button type="primary" @click="openModals1" style="margin-right: 20px">固定顶部距离</m-button>
		<m-button type="primary" @click="openModals2">固定高度</m-button>
	</div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
export default defineComponent({
	setup() {
		const show = ref(false)
		const show1 = ref(false)
		const show2 = ref(false)
		const closeModals = () => {
			show.value = false
		}
		const closeModals1 = () => {
			show1.value = false
		}
		const closeModals2 = () => {
			show2.value = false
		}
		const close = () => {
			show.value = false
		}
		const close1 = () => {
			show1.value = false
		}
		const close2 = () => {
			show2.value = false
		}
		const openModals = () => {
			show.value = true
		}
		const openModals1 = () => {
			show1.value = true
		}
		const openModals2 = () => {
			show2.value = true
		}
		return {
			show,
			show1,
			show2,
			openModals,
			closeModals1,
			closeModals2,
			openModals1,
			openModals2,
			closeModals,
			close,
			close1,
			close2
		}
	}
})
</script>
<style>
html,
body,
#app {
	height: 100%;
	width: 100%;
	margin: 0;
}
* {
	box-sizing: border-box;
}
.aaa {
	width: 200px;
	text-overflow: ellipsis;
	overflow: hidden;
	white-space: nowrap;
}
.left {
	flex: 1;
	overflow: auto;
	margin-right: 20px;
}
.left > div {
	height: 200px;
}
.left > div:nth-of-type(even) {
	background-color: bisque;
}
.right {
	flex: 0 0 230px;
}
</style>
