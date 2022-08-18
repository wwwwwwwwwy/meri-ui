<template>
  <div style="margin:100px">
    <m-fileUpload :limit='3' :multiple='true' host='http://120.53.206.130/api' action='https://gapmdev.persagy.com/api/uploads/fms'
       @changList='changList' @change="change" type='small' ></m-fileUpload>
  </div>
</template>


<script lang="ts">
import { log } from 'console'
import { defineComponent, ref } from 'vue'
export default defineComponent({
	setup() {
		const show = ref(false)
		const closeModal = () => {
			console.log('nimama')
			show.value = false
		}
		const close = () => {
			show.value = false
		}
		const openModal = () => {
			console.log('dddddd')
			show.value = true
		}
		return { show, closeModal, close, openModal }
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
