<template>
  <div class="file">

    <header>按钮的三种大小类型展示以及禁止，卡片高度和布局可以自定义，</header>
    <div class="upload-style">
      <m-fileUpload :limit='3' :multiple='true'  host='https://gapmdev.persagy.com/api/' action='https://gapmdev.persagy.com/api/upload/fms'
        @changList='changList' @change="change" type='small' :keys='"b"' display='column' :width='300'></m-fileUpload>
      <m-fileUpload :limit='3' :multiple='true'  host='https://gapmdev.persagy.com/api/' action='https://gapmdev.persagy.com/api/upload/fms'
        @changList='changList' @change="change" type='medium'  keys='a' :width='200' :height='100' display='row'></m-fileUpload>
      <!-- <m-fileUpload :limit='3' :multiple='true' host='http://120.53.206.130/api' action='https://gapmdev.persagy.com/api/upload/fms'
        @changList='changList' @change="change" type='large'></m-fileUpload> -->
         <m-fileUpload :limit='3' :multiple='true' host='http://120.53.206.130/api' action='https://gapmdev.persagy.com/api/upload/fms'
        @changList='changList' @change="change" type='large' :disabled="true" ></m-fileUpload>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, reactive } from 'vue'

export default defineComponent({
	setup() {
		const change = (file: any) => {
			console.log(file, 'file')
		}
		const changList = (arrs: Array<string>) => {
			console.log(arrs, 'urllist')
		}
		return { changList, change }
	}
})
</script>
<style scoped lang="less" >
.file{
  width: 100%;
.upload-style {
  margin-top: 10px;
	width: 100%;
	display: flex;
	flex-direction: row;
	justify-content: space-between;
}
}
</style>