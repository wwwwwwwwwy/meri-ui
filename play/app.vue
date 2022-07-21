<template>
  <div>
    正常<br>
    <m-input-number
      controls="normal"
      v-model:modelValue="dataVal"
    ></m-input-number>
    <br>
    两侧icon带边框
    <br>
    <m-input-number
      errorText='111'
      @change="clickItem"
      controls="operator"
      :precision='2'
      :max="200000"
      :step='0.5'
      :min="18"
      v-model:modelValue="dataVal"
    ></m-input-number>
    <!-- <m-input-number controls="arrow" ></m-input-number> -->
    <br>
    <br>
    两侧icon
    <br>
    <m-input-number
      size='large'
      controls="operatorIcon"
      @change="clickItem"
      :precision='0'
      width='146px'
      :min="18"
      v-model:modelValue="dataVal"
      :max='22'
      :step='0.5'
    ></m-input-number>
    <br>
    value:{{dataVal}}
    <br>
    右侧button
    <br>
    <m-input-number
      :prefix='"123"'
      @change="clickItem"
      controls="rightButton"
      v-model="dataVal"
    >
      <template #suffix>
        元
      </template>
    </m-input-number>
  </div>
  <br>

  <m-button
    type="primary"
    size="large"
    loading
    @click="clickItem"
  >主要按钮</m-button>
  <m-button
    type="primary"
    size="large"
    disabled
  >主要按钮</m-button>
  <m-button
    type="primary"
    size="large"
    @click="clickItem"
  >主要按钮</m-button>
  <m-button
    type="primary"
    size="medium"
  >主要按钮</m-button>
  <m-button
    type="primary"
    size="small"
  >主要按钮</m-button>
  <br />
  <br />
  <m-button
    type="default"
    size="large"
    loading
  >默认按钮</m-button>
  <m-button
    type="default"
    size="large"
    disabled
  >默认按钮</m-button>
  <m-button
    type="default"
    size="large"
  >默认按钮</m-button>
  <m-button
    type="default"
    size="medium"
  >默认按钮</m-button>
  <m-button
    type="default"
    size="small"
  >默认按钮</m-button>
  <br />
  <br />
  <m-button
    type="danger"
    size="large"
    loading
  >警示按钮</m-button>
  <m-button
    type="danger"
    size="large"
    disabled
  >警示按钮</m-button>
  <m-button
    type="danger"
    size="large"
  >警示按钮</m-button>
  <m-button
    type="danger"
    size="medium"
  >警示按钮</m-button>
  <m-button
    type="danger"
    size="small"
  >警示按钮</m-button>
  <br />
  <br />
  <m-button
    type="text"
    size="large"
    disabled
  >文字按钮</m-button>
  <m-button
    type="text"
    size="large"
  >文字按钮</m-button>
  <m-button
    type="text"
    size="medium"
  >文字按钮</m-button>
  <m-button
    type="text"
    size="small"
  >文字按钮</m-button>
  <br />
  <br />
  <m-button
    type="link"
    size="large"
    disabled
  >链接按钮</m-button>
  <m-button
    type="link"
    size="large"
  >链接按钮</m-button>
  <m-button
    type="link"
    size="medium"
  >链接按钮</m-button>
  <m-button
    type="link"
    size="small"
  >链接按钮</m-button>
  <br />
  <br />
  <m-button
    type="icon"
    icon="IconDelete"
    disabled
    size="large"
  >图标按钮</m-button>
  <m-button
    type="icon"
    icon="IconDelete"
    size="large"
  >图标按钮</m-button>
  <m-button
    type="icon"
    icon="IconDelete"
    size="medium"
  >图标按钮</m-button>
  <m-button
    type="icon"
    icon="IconDelete"
    size="small"
  >图标按钮</m-button>
  <br />
  <br />
  <m-button
    type="icon"
    icon-bg
    icon="IconDelete"
    disabled
    size="large"
  >图标按钮</m-button>
  <m-button
    type="icon"
    icon-bg
    icon="IconDelete"
    size="large"
  >图标按钮</m-button>
  <m-button
    type="icon"
    icon-bg
    icon="IconDelete"
    size="medium"
  >图标按钮</m-button>
  <m-button
    type="icon"
    icon-bg
    icon="IconDelete"
    size="small"
  >图标按钮</m-button>
  <br />
  <br />
  <m-button
    type="text"
    disabled
  >
    <m-icon
      type="IconDelete"
      size="large"
    ></m-icon>图标按钮
  </m-button>
  <m-button type="text">
    <m-icon
      type="IconDelete"
      size="large"
    ></m-icon>图标按钮
  </m-button>
  <m-button type="text">
    <m-icon
      type="IconDelete"
      size="medium"
    ></m-icon>图标按钮
  </m-button>
  <m-button type="text">图标按钮<m-icon
      type="IconDelete"
      size="medium"
    ></m-icon>
  </m-button>
  <m-button type="text">
    <m-icon
      type="IconDelete"
      size="small"
    ></m-icon>图标按钮
  </m-button>


  <m-button type="text" @click="openMessage">successMessage</m-button>
  <m-button type="text" @click="openError">errorMessage</m-button>
  <m-button type="text" @click="openInfoMessage">infoMessage</m-button>
  <m-button type="text" @click="openDefaultMessage">defaultMessage</m-button>

  <m-button type="text" @click="openDrawer">defaultDrawer</m-button>

  <m-drawer :show='drawerStatus' @close="closeDrawer" width='360px'  shadow={true}>
    <template #title>
        <!-- 标题111 -->
        <m-button type="default" size="small">默认按钮</m-button>
    </template>
    <template #content>
        标题111
    </template>
    <template #handle>
        <m-button type="primary" size="medium" @click="clickItem">主要按钮</m-button>
        <m-button type="default" size="medium">主要按钮</m-button>
    </template>
  </m-drawer>
</template>


<script lang="ts">
import { defineComponent, ref } from "vue";
import { $Message } from "../packages/components";
import "meri-icon/lib/style.css"
export default defineComponent({
  setup() {
    const list = ref([
      {
        id: 1,
        name: 11,
      },
      {
        id: 1,
        name: 22,
      },
      {
        id: 1,
        name: 33,
      },
    ]);
    const dataVal = ref<number>(18)

    const drawerStatus = ref<boolean>(false)
    console.log(dataVal);
    const closeDrawer = () => {
      console.log('closeDrawer')
      drawerStatus.value = false
    }

		const openMessage = () => {
			$Message.success({
				title: '成功信息提示，且需要让用户明确该操作对产品、其他模块和任务的影响文本文本文本文本文本文本文本文本文本',
				showClose: true,
				duration: 2000000,
				className: 'message_custom',
				button: 'default',
				buttonClick: () => {
					console.log(list)
				}
			})
		}

		const openError = () => {
			$Message.error({
				title: '成功信息提示，且需要让用户明确该操作对产品、其他模块和任务的影响文本文本文本文本文本文本文本文本文本',
				duration: 2000000,
				showClose: true
				// button: 'default',
				// buttonClick: ()=>{
				//   console.log(list)
				// }
			})
		}
		const clickItem = (...argu: any) => console.log(argu)

    const openDrawer = () => {
      drawerStatus.value = true
    }
    return { list,dataVal,drawerStatus, clickItem, openMessage, openError, openDrawer, closeDrawer };
  },
});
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
