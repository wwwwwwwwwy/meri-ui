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
        button: 'default',//按钮名称
        showClose: false, //是否显示关闭按钮
        duration: 2000, //按钮时长
        className: 'message_custom',//自定义类名
        buttonClick: ()=>{ //点击按钮触发
          console.log(11111)
        }
      });
    };

    const error = () => {
      $Message.error({
        title: '1234345', //提示信息
        button: 'default', //按钮文案
        showClose: false, //是否显示关闭按钮
        duration: 2000, //按钮时长
        buttonClick: ()=>{ //点击按钮触发
          console.log(11111)
        }
      });
    };

    return { success, error };
  },
});
</script>
