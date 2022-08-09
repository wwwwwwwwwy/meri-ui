<template>
  textarea设置宽高为最小宽高
  <m-input  rows="10"
          :type="'textarea'"
          placeholder="请输ss入"
          :maxlength="50"
          :errorText="value.length > 50 ? '长度大于50报错提示文案' : ''"
          v-model="value"
            width="500" height="500"
  >
  </m-input>

  <m-input
    :type="'textarea'"
    placeholder="请输入"
    :disabled="true"
    width="200"
    maxlength="50"
    :errorText="value.length > 50 ? '长度大于50报错提示文案' : ''"
    v-model="value"
  >
  </m-input>
</template>



<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  setup() {
    const value = ref("");
    return { value };
  },
});
</script>
