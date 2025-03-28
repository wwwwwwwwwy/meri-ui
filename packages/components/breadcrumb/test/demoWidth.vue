<template>
  <m-breadcrumb @change="change" :data="data" :itemNum="2" :nameWidth="50" :popWidth="200" />
</template>

<script lang="ts" setup>
import {reactive} from "vue";

const data = reactive([
  {
    name: "全部",
    url: "/"
  },
  {
    name: "强电专业",
    url: "/"
  },
  {
    name: "变配电系统超长超长超长超长超长超长超长超长超长超长超长超长超长超长变配电系统超长超长超长超长超长超长超长超长超长超长超长超长超长超长",
    url: "/"
  },
  {
    name: "配电箱",
  }
]);


const change = (item: object, i: number) => {
  console.log(item, i);
}

</script>
<style lang="less" scoped>
:deep(.m-breadcrumb-item__link) {
  max-width: 100px;
}
</style>
