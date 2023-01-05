
<template>
  <div class="content">
    <m-modal type='info' v-model:visible='shows' :title="'我是一个小弹窗'" :content='" This is a message. 弹窗最小高度144px，最大高度166px (该对话框仅用于删除)"'
      @close='close'>
       <template #footer>
        <div>
          <div class='footers'>
            <m-button @click="closeModals"  type="primary">关闭弹窗</m-button>
          </div>
        </div>
      </template>
    </m-modal>
   <m-modal type='default'  v-model:visible='show'  :title="'demo设置有esc按键关闭'" @close='close' :width="550">
     <template #content>
        <div>
          高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信自强、守正创新，踔厉奋发、勇毅前行，为全面建设社会主义现代化国家、全面推进中华民族伟大复兴而团结奋斗。
        </div>
      </template>
      <template #footer>
          
         <m-button @click="closeModal"  type="danger">关闭弹窗</m-button>
      </template>
    </m-modal>

    <m-modal type='default'  v-model:visible='isShowHeaderSlot'  :title="'demo设置有esc按键关闭'" @close='isShowHeaderSlot=false' :width="550">
      <template #header>自定义头部内容</template>
      <template #content>
        <div>
          高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信自强、守正创新，踔厉奋发、勇毅前行，为全面建设社会主义现代化国家、全面推进中华民族伟大复兴而团结奋斗。
        </div>
      </template>
      <template #footer>

        <m-button @click="isShowHeaderSlot = false"  type="danger">关闭弹窗</m-button>
      </template>
    </m-modal>
	
	<div>
    <m-button type="primary" @click="openModals" style="margin-right:10px">打开二次弹窗类型的</m-button>
    <m-button type="primary" @click="openModal" style="margin-right:10px">打开普通类型的</m-button>
    <m-button type="primary" @click="isShowHeaderSlot = true">普通类自定义头部</m-button>

	</div>

  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'

export default defineComponent({
	setup() {
		const show = ref(false)
		const shows = ref(false)
		const showError=ref(false)
    const isShowHeaderSlot = ref(false)

		const openModalError=()=>{
			showError.value=true
		}
		const closeModal = () => {
	
			show.value = false
		}
		const closeModals = () => {
	
			shows.value = false
		}
		const close = () => {}
		const openModal = () => {
	
			show.value = true
		}
		const openModals = () => {
	
			shows.value = true
		}
		return { showError,openModalError,show, shows,openModals,closeModal,closeModals, close, openModal,isShowHeaderSlot }
	}
})
</script>

<style lang="less" scoped>
html,
body,
#app,
.content {
	margin: 0;
	height: 100%;
	width: 100%;
}
.content {
	display: flex;
	.text {
		height: 100px;
		background-color: aqua;
	}
	.text1 {
		height: 1600px;
		background-color: #111;
	}
	.text2 {
		height: 100px;
		background-color: bisque;
	}
	.footers{
		padding: 24px 32px 20px;
		text-align: right;
	}
}
.deafult-button{
    margin-right: 10px;
    background: green;
    color: yellow;
    border-radius:2px ;
    padding: 10px;
}
</style>
