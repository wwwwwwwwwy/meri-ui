<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-18 12:44:58
-->
<template>
  <div class="ssssss">
    <div
      class="left"
      v-if="false"
    >
      <div id="base"><button @click="handleClick">11111</button></div>
      <div id="取消背景">取消背景</div>
      <div id="取消侧面的轨道">取消侧面的轨道</div>
      <div
        id="固定位置"
        style="padding-left: 200px"
      >
        固定位置
        <br />
        <br />
        <m-popover :show-arrow="false">
          <template #content>
            <m-tag color="#078372"> 自动计算背景色12123123123123123 </m-tag>
            <m-tag color="#078372"> 自动计 </m-tag>
          </template>
          <template #trigger>
            <m-tag color="#078372"> 自动计算背景色12123123123123123 </m-tag>
          </template>
        </m-popover>
        <br />
        <br />
        <m-popover
          trigger="click"
          placement="bottom"
          :beforeShow="beforeShow"
          @show="show"
        >
          <template #content>
            <m-tag color="#078372"> 自动计算背景色12123123123123123 </m-tag>
            <m-tag color="#078372"> 自动计 </m-tag>
          </template>
          <template #trigger>
            <m-tag color="#078372"> 自动计算背景色12123123123123123 </m-tag>
          </template>
        </m-popover>
        <br />
        <br />
        <m-popover
          trigger="click"
          v-model:visible="visible"
        >
          <template #content>
            <m-tag color="#078372"> 自动计算背景色12123123123123123 </m-tag>
            <m-tag color="#078372"> 自动计 </m-tag>
          </template>
          <template #trigger>
            <m-tag color="#078372"> 噢！我要自己手动！ </m-tag>
          </template>
        </m-popover>
      </div>
      <div
        id="滚动到"
        style="padding-left: 200px"
      >
        <m-dropdown
          :options="options"
          @select="select"
          @show="showDrop"
        >
          <m-tag color="#078372"> 自动计算背景色12123123123123123 </m-tag>
        </m-dropdown>
      </div>
      <div id="滚动到">
        滚动到
        <div
          class="aaa"
          v-ellipsis
        >滚动到滚动到滚动到滚动到滚动到滚动到</div>
        <m-popover
          placement="top-start"
          trigger="click"
        >
          <template #content>
            <m-tag color="#078372"> 自动计算背景色12123123123123123 </m-tag>
            <m-tag color="#078372"> 自动计 </m-tag>
          </template>
          <template #trigger>
            <m-tag color="#078372"> 自动计算背景色12123123123123123 </m-tag>
          </template>
        </m-popover>
        <m-popover
          placement="top-end"
          trigger="click"
        >
          <template #content>
            <m-tag color="#078372"> 自动计算背景色12123123123123123 </m-tag>
            <m-tag color="#078372"> 自动计 </m-tag>
          </template>
          <template #trigger>
            <m-tag color="#078372"> 自动计算背景色12123123123123123 </m-tag>
          </template>
        </m-popover>
      </div>
      <div
        id="anchor"
        style="padding-left: 200px"
      >
        <m-dropdown
          :options="options"
          @select="select"
          @show="showDrop"
          text="Dropdown List"
        > </m-dropdown>
        <br />
        <br />
        <m-dropdown
          :options="options"
          @select="select"
          @show="showDrop"
          type="button"
          text="Dropdown List"
          @btnClick="btnClick"
        >
        </m-dropdown>
        <br />
        <br />
        <m-dropdown
          :options="options1"
          @select="select"
          @show="showDrop"
          type="button"
          text="Dropdown List"
          @btnClick="btnClick"
        >
        </m-dropdown>
      </div>
      <div id="anchorFun"></div>
      <div>
        <m-pagination
          background
          :page-num="pageNum"
          :total="200"
          layout="total,prev,pager,next"
          @page-change="changepag"
        ></m-pagination>
        <br />
        <br />
        <m-pagination
          :page-num="pageNum"
          :total="200"
          layout="total,prev,pager,next"
        ></m-pagination>
        <br />
        <br />
        <m-pagination
          disabled
          background
          :page-num="pageNum"
          :total="200"
          layout="total,prev,pager,next"
        ></m-pagination>
        <br />
        <br />
        <m-pagination
          disabled
          :page-num="pageNum"
          :total="200"
          layout="total,prev,pager,next"
        ></m-pagination>
      </div>
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <div style="height: 500px"></div>
    </div>
    <div
      class="right"
      v-if="false"
    >
      <m-anchor
        :sections="sections"
        target=".left"
        width="200px"
      > </m-anchor>
    </div>
    <m-search></m-search>
    <br>
    <m-search
      :border="false"
      :key="1"
    ></m-search>
  </div>
</template>


<script lang="ts">
import { defineComponent, ref } from 'vue'
import { $Message } from '../packages/components'
export default defineComponent({
	setup() {
		const list = ref([
			{
				id: 1,
				name: 11
			},
			{
				id: 1,
				name: 22
			},
			{
				id: 1,
				name: 33
			}
		])

		const openMessage = () => {
			$Message.success({
				title: '1234345',
				showClose: false,
				duration: 2000,
				className: 'message_custom'
				// button: 'default',
				// buttonClick: ()=>{
				//   console.log(list)
				// }
			})
		}

		const openError = () => {
			$Message.error({
				title: '1234345',
				showClose: true
				// button: 'default',
				// buttonClick: ()=>{
				//   console.log(list)
				// }
			})
		}
		const clickItem = (...argu: any) => console.log(argu)

		return { list, clickItem, openMessage, openError }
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
