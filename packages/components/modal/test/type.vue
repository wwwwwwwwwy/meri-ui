<!--
 * @Author: guoxiaohuan
 * @Date: 2023-03-27 20:52:16
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2024-03-13 17:25:18
 * @Description:
-->
<template>
	<div>
		<m-modal
			type="full"
			v-model:visible="show"
			appendTo="#app"
			:autoClose="false"
			:title="'我是一个小弹窗我是一个小弹窗我是一个小弹窗我是一个小弹窗我是一个小弹窗我是一个小弹窗我是一个小弹窗我是一个小弹窗我是一个小弹窗我是一个小弹窗我是一个小弹窗我是一个小弹窗我是一个小弹窗我是一个小弹窗我是一个小弹窗我是一个小弹窗我是一个小弹窗我是一个小弹窗我是一个小弹窗我是一个小弹窗'"
			@close="show = false"
		>
			<template #header><div>我是全屏header插槽</div> </template>
			<template #content>
				高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信自强、守正创新，踔厉奋发、勇毅前行，为全面建设社会主义现代化国家、全面推进中华民族伟大复兴而团结奋斗。
			</template>
			<template #footer>
				<m-button @click="show = false">close</m-button>
				<m-button>primary</m-button>
			</template>
		</m-modal>
		<m-button type="primary" @click="show = true" style="margin-right: 20px">打开弹窗</m-button>
	</div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import MButton from '../../button/index'
export default defineComponent({
	components: { MButton },
	setup() {
		const show = ref(false)
		return {
			show
		}
	}
})
</script>
