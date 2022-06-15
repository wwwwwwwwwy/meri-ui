<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-15 16:23:47
-->
<template>
  <!-- <div><MTag color="#fff" bg-color="#000"> 自定义颜色 </MTag></div> -->
  <div>
    <div>
      <m-tag color="#fff" bg-color="#000"> 自定义颜色 </m-tag>
      <m-tag color="#078372"> 自动计算背景色 </m-tag>
      <m-tag color="#237B19"> 悉心 </m-tag>
      <m-tag color="#AA7803"> 瑟斯 </m-tag>
      <m-tag color="#B26206"> 生活就是一半烟火 </m-tag>
      <m-tag color="#AC2F28"> 生活 </m-tag>
      <m-tag color="#8C218C"> 差一点 </m-tag>
      <m-tag color="#4E1BA7"> 看不到我 </m-tag>
      <m-tag color="#161FA2"> 看不到我 </m-tag>
      <m-tag color="#373C43"> 看不到我 </m-tag>
    </div>
    <br />
    <div>
      <m-tag size="large" color="#0091ff">大标签</m-tag>
      <m-tag size="large" color="#078372"> 你要向阳 </m-tag>
      <m-tag size="large" color="#AA7803"> 善良 </m-tag>
      <m-tag size="large" color="#B26206"> 殇 </m-tag>
      <m-tag size="large" color="#AC2F28"> 2008512 </m-tag>
      <m-tag size="large" color="#237B19"> 希望 </m-tag>
      <m-tag size="large" color="#8C218C"> 小幸运 </m-tag>
      <m-tag size="large" color="#4E1BA7"> 喜欢 </m-tag>
      <m-tag size="large" color="#161FA2"> 热爱 </m-tag>
      <m-tag size="large" color="#373C43"> 跟风，不你追不上 </m-tag>
    </div>
    <br />
    <div>
      <m-tag type="processing">大标签</m-tag>
      <m-tag type="processing" icon="cc-run-in" color="#AC2F28" size="large"
        >大标签</m-tag
      >
      <m-tag
        icon="cc-run-in"
        color="#4E1BA7"
        size="large"
        style="margin-left: 12px"
      >
        <template #icon>
          <Demo></Demo>
        </template>
        大标签</m-tag
      >
    </div>
    <br />
    <div>
      <m-tag type="processing" dot>processing</m-tag>
      <m-tag color="#AC2F28" dot>不被关爱</m-tag>
      <m-tag color="#4E1BA7" dot>你好！</m-tag>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import Demo from "./demo.vue";
export default defineComponent({
  components: { Demo },
  setup() {
    return {};
  },
});
</script>
