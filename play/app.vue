<template>
  <div>
    <m-modal type='default' :visible='show' :title="'我是一个小谭窗'" @close='close'>
      <span>你好小朋友</span>
	  <template #content>
		  <div style="height:99px">
			  dddddddddddddddddddddddddddddddddddddddddd
			  ddddddd
			  ddddddddddddddddddddddddddddvddddddddddddddv
		  </div>
	  </template>
      <template #footer>
        <m-button type="default" @click='closeModal'>close</m-button>
        <m-button type="primary">primary</m-button>
      </template>
    </m-modal>
  </div>
</template>


<script lang="ts">
import { log } from 'console'
import { defineComponent, ref } from 'vue'
import { $Message } from '../packages/components'
export default defineComponent({
	setup() {
		const show=ref(true)
		const closeModal=()=>{
			console.log('nimama')
			show.value=false
		}
		const close=()=>{
			show.value=false
		}
		return {show,closeModal,close}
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
