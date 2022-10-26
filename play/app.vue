<template>
  <div class="content">
   <m-banner type="warn" closable='true' message='这是常见的换行插槽这是常见的换行插槽这是常见的换行插槽这是常见的换行插槽这是常见的换行插槽这是常见的换行插槽这是常见的换行插槽' style="margin-bottom:10px" width='550'>
    <template #footer>
      <m-button type="primary" size="small" style="float:right;margin-top:8px">我是换行按钮</m-button>
    </template>
  </m-banner>
  <m-banner  width='550' type="warn" closable='true' message='这是常见的不换行插槽' style="margin-bottom:10px">
    <template #line>
      <m-button type="primary" size="small" style="margin:0 10px 0 50px;">不换行按钮</m-button>
    </template>
  </m-banner>
   <m-banner  width='550' type="warn" message='这是常见的不换行插槽' style="margin-bottom:10px">
    <template #line>
      <m-button type="primary" size="small" style="margin:0 0px 0 50px;">不换行按钮</m-button>
    </template>
  </m-banner>
   <m-banner type="info" message='这是常见默认的横幅' style="margin-bottom:10px"  closable='true'>这是常见默认的横幅</m-banner>
  <m-banner type="error" message='这是错误类型的横幅' style="margin-bottom:10px"  closable='true'>这是错误类型的横幅</m-banner>
  <m-banner type="warn" message='这是警告类型的横幅' style="margin-bottom:10px"  closable='true'>这是警告类型的横幅</m-banner>
  <m-banner type="info" message='这是常见默认的横幅' style="margin-bottom:10px" >这是常见默认的横幅</m-banner>
  <m-banner type="error" message='这是错误类型的横幅' style="margin-bottom:10px" >这是错误类型的横幅</m-banner>
  <m-banner type="warn" message='这是警告类型的横幅' style="margin-bottom:10px" >这是警告类型的横幅</m-banner>

  </div>
</template>
<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  setup() {

    return {}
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
	}
})
</script>
<style lang="less">
html,
body {
	height: 100%;
}

.content {
	width: 50%;
	margin: 200px auto;
	height: 600px;
	overflow: auto;
	display: flex;
	align-items: center;
	flex-direction: column;
	border: 1px solid #123a12;
}
</style>