<template>
  <m-input  :clearable="true" v-model="value" @clear="clear" @pressEnter="pressEnter" :error-text="data.saveStatus ? '必填项不可为空' : ''" > </m-input>
  <button @click="changeStatus">12312312</button>
</template>



<script lang="ts">
import { defineComponent, reactive, ref } from "vue";

export default defineComponent({
  setup() {
    const value = ref("");
    const data = reactive({
      saveStatus: false
    })
    let clear = ()=>{
      console.log('hhh');
    }
    const pressEnter = () => {
      console.log('回车')
    }
    const changeStatus = () => {
      data.saveStatus = !data.saveStatus
      console.log(data.saveStatus)
    }
    return { value ,clear, pressEnter, data, changeStatus};
  },
});
</script>
