<!--
 * @Author: guoxiaohuan
 * @Date: 2022-07-25 20:58:10
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-25 20:58:21
 * @Description: 
-->
<template>
	<div style='margin:500px 100px'>
		<m-popover content='我是提示文字' placement='top-start' text='eeeeee' @cancelEvent='cancel' @confirmEvent='confirm'>
			<template #trigger>
				<m-button>Dark</m-button>
			</template>
		</m-popover>
		<!-- <m-popover :effect='"light"' content='我是提示文字'>
			<template #trigger>
				<m-button>Light</m-button>
			</template>
		</m-popover>-->
	</div>
</template>


<script lang="ts">
import { defineComponent, reactive, ref, watch } from 'vue'

export default defineComponent({
	setup() {
		const cancel = () => {
			console.log('我是默认的按钮呀')
		}
		const confirm = () => {
			console.log('我是qudddd的按钮呀')
		}
		return { cancel, confirm }
	}
})
</script>