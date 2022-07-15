<template>
  <m-button type="primary" @click="success">success</m-button>
  <m-button type="error" @click="error">error</m-button>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { $Message } from "../index";

export default defineComponent({
  setup() {
    const success = () => {
      $Message.success({
        title: '1234345',//提示信息
        button: 'default'//按钮名称
      });
    };

    const error = () => {
      $Message.error({
        title: '1234345',//提示信息
        button: 'default'//按钮名称
      });
    };

    return { success, error };
  },
});
</script>
