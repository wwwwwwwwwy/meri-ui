<template>
  textarea设置宽高为最小宽高
  <m-input :rows="5" :type="'textarea'" placeholder="请输入" v-model="value" :width="200" @change="changeInput" :height="200">
  </m-input>

  <m-input :type="'textarea'" placeholder="请输入" :disabled="true" :width="300" :maxlength="10" v-model="value" >
  </m-input>
  <m-input :type="'textarea'" placeholder="请输入" v-model="value1" :width="200" :height="50">
  </m-input>
  autosize 设置最大最小行数,只设置minRows时最小行数为minRows,超过此行数会自动撑开
  <m-input :type="'textarea'" placeholder="请输入" v-model="value"  :autosize="{ minRows: 1}" @change="changeInput">  </m-input>
</template>



<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  setup() {
    const value = ref("");
    const value1 = ref("22222");
    const changeInput = (currentValue:any) =>{
      console.log('输出---->',currentValue)
    }
    return { value,changeInput,value1};
  },
});
</script>
