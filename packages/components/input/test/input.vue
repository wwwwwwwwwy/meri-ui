<template>
  <m-input v-model="value" @clear="clear" @pressEnter="pressEnter" :autofocus="false"> </m-input>
</template>



<script lang="ts">
import { defineComponent, reactive, ref } from "vue";

export default defineComponent({
  setup() {
    const value = ref("");
    let clear = ()=>{
      console.log('hhh');
    }
    const pressEnter = () => {
      console.log('回车')
    }
    return { value ,clear, pressEnter };
  },
});
</script>
