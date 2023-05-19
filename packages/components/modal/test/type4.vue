<template>
	<div class="content">
		<m-modal
			type="info"
			v-model:visible="show"
			:title="'我是一个小弹窗我是一个小弹窗我是一个小弹窗我是一个小弹窗我是一个小弹窗'"
			:content="' This is a message. 弹窗最小高度144px，最大高度166px (该对话框仅用于删除)'"
			@close="show = false"
		>
			<template #footer>
				<div class="footers">
					<m-button @click="show = false" type="primary">关闭弹窗</m-button>
				</div>
			</template>
		</m-modal>
		<m-modal
			type="default"
			v-model:visible="show1"
			:titleOverflow="false"
			:title="'demo设置有esc按键关闭demo设置有esc按键关闭demo设置有esc按键关闭demo设置有esc按键关闭demo设置有esc按键关闭demo设置有esc按键关闭demo设置有esc按键关闭'"
			@close="show1 = false"
			:width="550"
		>
			<template #content>
				<div>
					高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信自强、守正创新，踔厉奋发、勇毅前行，为全面建设社会主义现代化国家、全面推进中华民族伟大复兴而团结奋斗。
				</div>
			</template>
			<template #footer>
				<m-button @click="show1 = false" type="danger">关闭弹窗</m-button>
			</template>
		</m-modal>
		<m-modal
			type="default"
			v-model:visible="show2"
			:title="'demo设置有esc按键关闭demo设置有esc按键关闭demo设置有esc按键关闭demo设置有esc按键关闭demo设置有esc按键关闭demo设置有esc按键关闭demo设置有esc按键关闭'"
			@close="show2 = false"
			:width="550"
		>
			<template #content>
				<div>
					高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信自强、守正创新，踔厉奋发、勇毅前行，为全面建设社会主义现代化国家、全面推进中华民族伟大复兴而团结奋斗。
				</div>
			</template>
			<template #footer>
				<m-button @click="show2 = false" type="danger">关闭弹窗</m-button>
			</template>
		</m-modal>
		<m-modal
			type="default"
			v-model:visible="isShowHeaderSlot"
			:title="'demo设置有esc按键关闭'"
			@close="isShowHeaderSlot = false"
			:width="550"
		>
			<template #header><div style="padding: 16px 24px">我是一个小弹窗</div> </template>
			<template #content>
				高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信自强、守正创新，踔厉奋发、勇毅前行，为全面建设社会主义现代化国家、全面推进中华民族伟大复兴而团结奋斗。
			</template>
			<template #footer>
				<m-button @click="isShowHeaderSlot = false" type="danger">关闭弹窗</m-button>
			</template>
		</m-modal>

		<div>
			<m-button type="primary" @click="show = true" style="margin-right: 10px">打开二次弹窗类型的</m-button>
			<m-button type="primary" @click="show1 = true" style="margin-right: 10px">标题超出换行的</m-button>
			<m-button type="primary" @click="show2 = true" style="margin-right: 10px">标题超出隐藏的</m-button>
			<m-button type="primary" @click="isShowHeaderSlot = true">普通类自定义头部</m-button>
		</div>
	</div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'

export default defineComponent({
	setup() {
		const isShowHeaderSlot = ref(false)
		const show = ref(false)
		const show1 = ref(false)
		const show2 = ref(false)
		return {
			show2,
			show1,
			show,
			isShowHeaderSlot
		}
	}
})
</script>

<style lang="less" scoped>
html,
body,
#app,
.content {
	margin: 0;
	height: 100%;
	width: 100%;
}
.content {
	display: flex;

	.footers {
		padding: 24px 32px 20px;
		text-align: right;
	}
}
.deafult-button {
	margin-right: 10px;
	background: green;
	color: yellow;
	border-radius: 2px;
	padding: 10px;
}
</style>
