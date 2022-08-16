<template>
  <div>
    <m-modal type='info' :visible='show' :title="'我是一个小弹窗'" :content='" This is a message. 弹窗最小高度144px，最大高度166px (该对话框仅用于删除)"'>
      <template #footer>
        <m-button @click="closeModal">取消</m-button>
        <m-button type="primary" @click="closeModal" style="margin-left:20px">确dd定</m-button>
      </template>

    </m-modal>

    <m-modal type='error' :visible='shows' :title="'我是一个小弹窗'" :content='" This is a message. 弹窗最小高度144px，最大高度166px (该对话框仅用于删除)"'>
    </m-modal>
    <div style="display:flex;">
      <m-button type="primary" @click="openModal">打开info弹窗</m-button>
      <m-button type="primary" @click="openModals" style="margin-left:20px">打开error弹窗</m-button>
    </div>

  </div>
</template>
<script lang="ts">
import { log } from 'console'
import { defineComponent, ref } from 'vue'
import MButton from '../../button/index'
export default defineComponent({
	components: { MButton },
	setup() {
		const show = ref(false)
		const shows = ref(false)
		const closeModal = () => {
			show.value = false
		}
		const close = () => {
			show.value = false
		}
		const openModal = () => {
			show.value = true
		}
		const closeModals = () => {
			shows.value = false
		}
		const closes = () => {
			shows.value = false
		}
		const openModals = () => {
			shows.value = true
		}
		return { show, shows, closeModal, close, openModal, closeModals, closes, openModals }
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
