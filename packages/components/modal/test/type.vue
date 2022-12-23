<template>
	<div>
	  <m-modal type='full'  v-model:visible='show' :autoClose="false" :title="'我是一个小弹窗'" @close='close'>
	 
		<template #content>
			<div style="height:99px">
			  高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想，弘扬伟大建党精神，自信自强、守正创新，踔厉奋发、勇毅前行，为全面建设社会主义现代化国家、全面推进中华民族伟大复兴而团结奋斗。
			</div>
		</template>
		<template #footer>
		  <m-button @click='closeModal'>close</m-button>
		  <m-button type="primary">primary</m-button>
		</template>
	  </m-modal>
	  
  
			<m-button type="primary" @click="openModal" style="margin-right:20px">打开弹窗</m-button>
	</div>
  </template>
  
  
  <script lang="ts">
  import { log } from 'console'
  import { defineComponent, ref } from 'vue'
  import MButton from '../../button/index'
  export default defineComponent({
		components: { MButton },
	  setup() {
		  const show=ref(false)
		  const closeModal=()=>{
	  
			  show.value=false
		  }
		  const close=()=>{
			  show.value=false
		  }
	  const openModal = () => {
		  
			  show.value = true
		  }
		  const shows=ref(false)
		  const closeModals=()=>{
		  
			  shows.value=false
		  }
		  const closes=()=>{
			  shows.value=false
		  }
	  const openModals = () => {
	  
			  shows.value = true
		  }
		  const showl=ref(false)
		  const closeModall=()=>{
	  
			  showl.value=false
		  }
		  const closel=()=>{
			  shows.value=false
		  }
	  const openModall = () => {
		  
			  showl.value = true
		  }
		  return {show,closeModal,close,openModal,shows,closeModals,closes,openModals,showl,closeModall,closel,openModall}
	  }
  })
  </script>
  <style>
  html,
  body,
  #app {
	  height: 100%;
	  width: 100%;
	  margin: 0;
  }
  * {
	  box-sizing: border-box;
  }
  .aaa {
	  width: 200px;
	  text-overflow: ellipsis;
	  overflow: hidden;
	  white-space: nowrap;
  }
  /* .ssssss {
	height: 100%;
	width: 100%;
	display: flex;
  } */
  .left {
	  flex: 1;
	  overflow: auto;
	  margin-right: 20px;
  }
  .left > div {
	  height: 200px;
  }
  .left > div:nth-of-type(even) {
	  background-color: bisque;
  }
  .right {
	  flex: 0 0 230px;
  }
  </style>
  