<template>
  <m-select :options="options" :moduleValue="value"></m-select>
  <m-select disabled></m-select>
  <m-select showSearch placeholder="请输入关键字"></m-select>
</template>


<script lang="ts">
import {defineComponent, ref, reactive} from "vue";

export default defineComponent({
  setup() {
    return {
      value: ref("123456"),
      options: reactive([
        {
          name: "电脑",
          id: 1,
        },
        {
          name: "手机",
          id: 2
        },
        {
          name: "游戏",
          id: 3
        },
        {
          name: "WX",
          id: 4
        },
        {
          name: "QQ",
          id: 5
        },
      ])
    };
  },
});
</script>
