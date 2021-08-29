<!--
 * @Author: wangyongcun
 * @Date: 2021-08-27 18:07:57
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-08-28 23:00:05
 * @Description: 代码演示
-->
<template>
  <div class="demo-block">
    <div class="demo-source">
      <slot name="demo"></slot>
    </div>
    <div class="demo-code">
      <!-- 代码的插槽 -->
      <div class="demo-code-slot" v-show="show"><slot></slot></div>
      <!-- 展开收起 -->
      <div
        :class="[
          'demo-control',
          show && 'demo-control-show',
          isHover && 'demo-control-hover',
        ]"
        @click="show = !show"
        @mouseenter="isHover = true"
        @mouseleave="isHover = false"
      >
        <transition name="arrow-slide">
          <i class="demo-control-caret"></i>
        </transition>
        <transition name="text-slide">
          <span v-show="isHover">{{ controlText }}</span>
        </transition>
      </div>
    </div>
  </div>
</template>
<script>
import { defineComponent } from "vue";
export default defineComponent({
  name: "demo",
  data() {
    return {
      show: true,
      isHover: false,
    };
  },
  computed: {
    controlText() {
      return this.show ? "展开代码" : "收起代码";
    },
  },
});
</script>
