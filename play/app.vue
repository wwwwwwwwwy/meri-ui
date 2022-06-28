<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-28 20:10:30
-->
<template>
  <div class="ssssss">
    <div class="left">
      <div id="base">base</div>
      <div id="取消背景">取消背景</div>
      <div id="取消侧面的轨道">取消侧面的轨道</div>
      <div id="固定位置" style="padding-left: 200px">
        固定位置
        <br />
        <br />
        <m-popover trigger="click">
          <template #content>
            <m-tag color="#078372" @click="handleClick">
              自动计算背景色12123123123123123 </m-tag
            ><m-tag color="#078372" @click="handleClick"> 自动计 </m-tag>
          </template>
          <template #trigger
            ><m-tag color="#078372" @click="handleClick">
              自动计算背景色12123123123123123
            </m-tag></template
          >
        </m-popover>
        <br />
        <br />
        <m-popover trigger="click" placement="bottom">
          <template #content>
            <m-tag color="#078372" @click="handleClick">
              自动计算背景色12123123123123123 </m-tag
            ><m-tag color="#078372" @click="handleClick"> 自动计 </m-tag>
          </template>
          <template #trigger
            ><m-tag color="#078372" @click="handleClick">
              自动计算背景色12123123123123123
            </m-tag></template
          >
        </m-popover>
        <br />
        <br />
        <m-popover trigger="click">
          <template #content>
            <m-tag color="#078372" @click="handleClick">
              自动计算背景色12123123123123123 </m-tag
            ><m-tag color="#078372" @click="handleClick"> 自动计 </m-tag>
          </template>
          <template #trigger
            ><m-tag color="#078372" @click="handleClick">
              自动计算背景色12123123123123123
            </m-tag></template
          >
        </m-popover>
      </div>
      <div id="滚动到" style="padding-left: 200px">
        <m-dropdown2>
          <m-tag color="#078372" @click="handleClick">
            自动计算背景色12123123123123123
          </m-tag>
        </m-dropdown2>
      </div>
      <div id="滚动到">
        滚动到
        <div class="aaa" v-ellipsis>滚动到滚动到滚动到滚动到滚动到滚动到</div>
      </div>
      <div id="anchor">anchor</div>
      <div id="anchorFun">anchorFun</div>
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
    <div class="right">
      <m-anchor :sections="sections" target=".left" width="200px"> </m-anchor>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, reactive, toRefs } from "vue";

export default defineComponent({
  setup() {
    window.scroll = () => {
      console.log(123);
    };
    const state = reactive({
      sections: [
        {
          label: "基础用法11111111111111111111 ",
          id: "base",
          children: [{ label: "取消背景" }, { label: "取消侧面的轨道" }],
        },

        { label: "固定位置" },
        { label: "滚动到" },
        {
          id: "anchor",
          label: "Anchor 属性Anchor 属性Anchor 属性Anchor 属性Anchor 属性",
        },
        { id: "anchorFun", label: "Anchor 方法" },
      ],
    });
    const handleClick = () => {
      console.log("asdasdasd");
    };
    return { ...toRefs(state), handleClick };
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
.ssssss {
  height: 100%;
  width: 100%;
  display: flex;
}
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
