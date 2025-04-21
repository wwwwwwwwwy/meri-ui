<template>
	<div>
		<m-modal type='full' v-model:visible='show' :autoClose="false" :title="'我是一个小弹窗11'" @close='close'>
			<template #content>
				<div style="height:99px">
					高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信自强、守正创新，踔厉奋发、勇毅前行，为全面建设社会主义现代化国家、全面推进中华民族伟大复兴而团结奋斗。
				</div>
			</template>
			<template #footer>
				<m-button type="default" @click='show = false'>close</m-button>
				<m-button type="primary">primary</m-button>
			</template>
		</m-modal>
		<m-button type="primary" @click="show = true">手动延迟3S关闭</m-button>
	</div>
</template>


<script lang="ts">
import { defineComponent, ref } from 'vue'
import MButton from '../../button/index'
export default defineComponent({
	components: { MButton },
	setup() {
		const show = ref(false)
		const close = () => {
			setTimeout(() => {
				show.value = false
			}, 3000);
		}
		return { show, close }
	}
})
</script>