<template>
	<div>
		<m-modal type="default" v-model:visible="show" :title="'demo设置有esc按键关闭'" :width="550">
			<template #content>
				<div>
					高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信自强、守正创新，踔厉奋发、勇毅前行，为全面建设社会主义现代化国家、全面推进中华民族伟大复兴而团结奋斗。
					<m-modal type="info" v-model:visible="shows" :title="'我是一个小弹窗'" :content="'高举中国特色社会主义伟大旗帜'">
						<template #footer>
							<div>
								<div class="footers">
									<m-button @click="shows = false" type="primary">关闭弹窗</m-button>
								</div>
							</div>
						</template>
					</m-modal>
					<m-button type="primary" @click="shows = true" style="margin-right: 10px">再次确认</m-button>
				</div>
			</template>
			<template #footer>
				<m-button @click="show = false" type="danger">关闭弹窗</m-button>
			</template>
		</m-modal>

		<m-button type="primary" @click="show = true">打开弹框</m-button>
	</div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'

export default defineComponent({
	setup() {
		const show = ref(false)
		const shows = ref(false)
		const showError = ref(false)
		return { showError, show, shows }
	}
})
</script>
