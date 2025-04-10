<template>
	<div>
		<m-modal type="default" v-model:visible="show" :footer="false" :title="'我是一个小弹窗'" :width="550"
			:closeable="false">
			<template #content>
				<div>
					高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信自强、守正创新，踔厉奋发、勇毅前行，为全面建设社会主义现代化国家、全面推进中华民族伟大复兴而团结奋斗。
				</div>
			</template>
			<template #footer>
				<m-button type="default" @click.stop="show = false">close123</m-button>
				<m-button type="primary">primary123</m-button>
			</template>
		</m-modal>

		<m-button type="primary" @click="show = true">隐藏footer及关闭按钮 esc可关闭</m-button>
	</div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
export default defineComponent({
	setup() {
		const show = ref(false)
		return { show }
	}
})
</script>
