<!--
 * @Author: zhangxueting
 * @Date: 2022-05-09 09:27:22
 * @LastEditors: zhangxueting
 * @LastEditTime: 2022-07-19 12:16:08
 * @Description: 页签组件demo
-->
<template>
  <!-- 常规页签 -->
  <m-tabs
    v-model="on"
    width="100"
    barWidth="40"
    :items="items"
  >{{ items }}</m-tabs>
  <!-- 常规页签 large/默认 -->
  <m-tabs
    v-model="on"
    :items="items"
    size="large"
  >
    {{ items }}
  </m-tabs>
  <!-- 常规页签 medium -->
  <m-tabs
    v-model="on"
    :items="items"
    barWidth="80"
    size="medium"
  >
    {{ items }}
  </m-tabs>

  <!-- 内容页签 默认/中 -->
  <m-tabs
    :items="items"
    v-model="on"
    type="card"
  >
    {{ items }}
  </m-tabs>

  <!-- 内容页签 默认/大 -->
  <m-tabs
    :items="items"
    v-model="on"
    type="card"
    size="large"
  >
    {{ items }}
  </m-tabs>

  <!-- 内容页签 默认/小 -->
  <m-tabs
    :items="items"
    v-model="on"
    type="card"
    size="small"
  >
    {{ items }}
  </m-tabs>

  <!-- 内容页签有边框 默认/中 -->
  <m-tabs
    width="100"
    :items="items"
    v-model="on"
    size="medium"
    type="border"
  >
    {{ items }}
  </m-tabs>

  <!-- 内容页签有边框 大 -->
  <m-tabs
    :items="items"
    v-model="on"
    size="large"
    type="border"
  >
    {{ items }}
  </m-tabs>

  <!-- 内容页签有边框 小 -->
  <m-tabs
    :items="items"
    v-model="on"
    size="small"
    type="border"
  >
    {{ items }}
  </m-tabs>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import { range } from "lodash";
import { Item } from "../../utils/types";

export default defineComponent({
  setup() {
    const items = ref<Item[]>([
      {
        id: "1",
        name: `单选按钮`,
        disabled: false,
      },
      {
        id: "2",
        name: `单选按钮`,
        disabled: false,
      },
      {
        id: "3",
        name: `单选按钮`,
        disabled: false,
      },
      {
        id: "4",
        name: `单选按钮`,
        disabled: false,
      },
      {
        id: "5",
        name: `单选按钮`,
        disabled: false,
      },
    ]);

    const on = ref("2");

    return { items, on };
  },
});
</script>
