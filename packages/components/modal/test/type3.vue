<template>
	<div>
		<m-modal
			type="default"
			v-model:visible="show"
			:title="'我是一个小弹窗'"
			@close="close"
			:width="550"
			:maxHeight="300"
			align-center
		>
			<template #content>
				<div>
					高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信自强、守正创新，踔厉奋发、勇毅前行，为全面建设社会主义现代化国家、全面推进中华民族伟大复兴而团结奋斗。高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信自强、守正创新，踔厉奋发、勇毅前行，为全面建设社会主义现代化国家、全面推进中华民族伟大复兴而团结奋斗。高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信自强、守正创新，踔厉奋发、勇毅前行，为全面建设社会主义现代化国家、全面推进中华民族伟大复兴而团结奋斗。高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信自强、守正创新，踔厉奋发、勇毅前行，为全面建设社会主义现代化国家、全面推进中华民族伟大复兴而团结奋斗。高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信自强、守正创新，踔厉奋发、勇毅前行，为全面建设社会主义现代化国家、全面推进中华民族伟大复兴而团结奋斗。高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信自强、守正创新，踔厉奋发、勇毅前行，为全面建设社会主义现代化国家、全面推进中华民族伟大复兴而团结奋斗。高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信自强、守正创新，踔厉奋发、勇毅前行，为全面建设社会主义现代化国家、全面推进中华民族伟大复兴而团结奋斗。高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信自强、守正创新，踔厉奋发、勇毅前行，为全面建设社会主义现代化国家、全面推进中华民族伟大复兴而团结奋斗。高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信自强、守正创新，踔厉奋发、勇毅前行，为全面建设社会主义现代化国家、全面推进中华民族伟大复兴而团结奋斗。
				</div>
			</template>
			<template #footer>
				<m-button type="default" @click.stop="closeModal">close</m-button>
				<m-button type="primary">primary</m-button>
			</template>
		</m-modal>
		<m-modal
			type="default"
			v-model:visible="shows"
			:title="'我是一个小弹窗'"
			@close="close"
			:topY="50"
			align-center
		>
			<template #content>
				<div>
					高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信自强、守正创新，踔厉奋发、勇毅前行，为全面建设社会主义现代化国家、全面推进中华民族伟大复兴而团结奋斗。
				</div>
			</template>
			<template #footer>
				<m-button type="default" @click.stop="closeModals">取消</m-button>
				<m-button type="primary" @click.stop="closeModals">确定</m-button>
			</template>
		</m-modal>
		<m-button type="primary" @click="openModal" style="margin-right: 20px">默认居中弹窗</m-button>
		<m-button type="primary" @click="openModals">固定顶部底部距离居中弹框</m-button>
	</div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
export default defineComponent({
	setup() {
		const show = ref(false)
		const shows = ref(false)
		const closeModal = () => {
			show.value = false
		}
		const closeModals = () => {
			shows.value = false
		}
		const close = () => {
			show.value = false
		}
		const openModal = () => {
			show.value = true
		}
		const openModals = () => {
			shows.value = true
		}
		return {
			show,
			shows,
			openModals,
			closeModals,
			closeModal,
			close,
			openModal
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
