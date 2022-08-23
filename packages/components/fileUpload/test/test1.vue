<template>
  <div class="file">

    <header>按钮的三种大小类型展示以及禁止，卡片高度和布局可以自定义，</header>
    <div class="upload-style">
      <m-fileUpload :limit='3' :multiple='true' host='https://gapmdev.persagy.com/api' action='https://gapmdev.persagy.com/api/upload/fms'
        @changList='changList' @change="change" type='drop' :keys='"b"' display='column' :width='300' :dropTitle='"文件拖过来"'  :dropContent='"自定义语句"'></m-fileUpload>
     <m-fileUpload :limit='3' :multiple='true' host='https://gapmdev.persagy.com' action='https://gapmdev.persagy.com/api/upload/dfms'
        @changList='changList' @change="change" type='drop' :keys='"b"' display='row' :width='200' :dropTitle='"自定义语句"' :dropHeight='200'  :dropContent='"自定义宽高"'></m-fileUpload>
    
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