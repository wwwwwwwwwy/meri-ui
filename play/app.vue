<!--
 * @FilePath: app.vue
 * @Author: zhangjiaqi
 * @Date: 2022-08-22 19:55:45
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2022-08-22 20:34:38
 * Copyright: 2022 xxxTech CO.,LTD. All Rights Reserved.
 * @Descripttion: 
-->

<template>
  <div class="content">
    <!-- <m-modal type='info' v-model:visible='show' :title="'我是一个小弹窗'" :content='" This is a message. 弹窗最小高度144px，最大高度166px (该对话框仅用于删除)"'
      @close='close'>
    </m-modal>
    <m-modal type='error' v-model:visible='shows'  :content='"这个弹窗没有标题，只有内容，底部是自定义dom，插入自己的dom"'
      @close='close'>
      <template #footer>
        <div>
          <div class='footers'>
            <m-button @click="closeModals"  type="primary">关闭弹窗</m-button>
           
          </div>
        </div>
      </template>
    </m-modal>
	 <m-modal type='error' v-model:visible='showError'  :title="'默认的警告弹窗'" :content='"底部样式可以自定义，标题可以没有，只有内容"'
      @close='close'>
      
    </m-modal>
	<div>
    <m-button type="primary" @click="openModal">打开默认info弹窗</m-button>
	<m-button type="primary" @click="openModalError" style="margin-left:20px">打开默认error弹窗</m-button>
	<m-button type="primary" @click="openModals" style="margin-left:20px">打开自定义弹窗</m-button>
	</div> -->
	<!-- <m-time-picker v-model="time" range @change="change"></m-time-picker> -->
    <m-time-picker-panel v-model="time" range @change="change" format="hm"></m-time-picker-panel>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'

export default defineComponent({
	setup() {
		const time = ref('');
		const change = (v) =>{
			console.log(v);
		}
		return { time,change}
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
		padding: 20px;
		text-align: right;
	}
}
</style>
