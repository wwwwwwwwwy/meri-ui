<template>
  <div>
    <m-empty>
		 <template #content>
            <div class="content-box">我是自定义描述<a>查看详情</a></div>
        </template>
		  <template #footer>
            <m-button type="primary" >按钮</m-button>
        </template>
	</m-empty>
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
