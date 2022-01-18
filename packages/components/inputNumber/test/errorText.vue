<template>
  <m-input-number
    placeholder="输入数字"
    :errorText="dataVal > 10 ? '输入数字不能大于10' : ''"
    v-model="dataVal"
  ></m-input-number>
</template>
<script>
export default {
  data() {
    return {
      dataVal: 12,
    };
  },
};
</script>
