<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
	<div class="container">
		<m-fileUpload :type="'drop'" :multiple='true' action='https://gapmdev.persagy.com/api/upload/fms'>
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
.container {
	width: 750px;
	height: 450px;
}
</style>
