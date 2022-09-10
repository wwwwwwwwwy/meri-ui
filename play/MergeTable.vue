<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<div class="container">
		<m-fileUpload accepts=".xls,.xlsx" :multiple='true' action='https://gapmdev.persagy.com/api/upload/fms'>
		</m-fileUpload>
	</div>
</template>


<script lang="ts">
import { CSSProperties, defineComponent, h, reactive, ref } from 'vue'
import _ from 'lodash'
export default defineComponent({
	components: {},
	setup() {
		const fileListStyle: CSSProperties = {
			flexDirection: "row"
		}

		const fileItemStyle: CSSProperties = {
			"max-width": "300px"
		}

		return { fileListStyle, fileItemStyle }
	}
})
</script>
<style>
html,
body {
	padding: 0;
	margin: 0;
	height: 100vh;
	width: 100vw;
}

.container {
	width: 750px;
	height: 450px;
}
</style>
