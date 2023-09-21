<template>
  <m-input-number v-model="dataVal" placeholder="不做限制"></m-input-number>
  <m-input-number v-model="dataVal1" placeholder="只能输入整数数字" :precision="0" width="300px"></m-input-number>
  <m-input-number v-model="dataVal2" placeholder="输入数字" :precision="2"></m-input-number>
  <m-input-number v-model="dataVal3" placeholder="输入数字" :precision="3"></m-input-number>
</template>
<script>
export default {
  data() {
    return {
      dataVal: '',
      dataVal1: '',
      dataVal2: '',
      dataVal3: '',
    };
  },
  methods:{
    blur(){
      console.log('blur')
    }
  },
  watch:{
    dataVal(){
      console.log(this.dataVal);
    }
  }
}
</script>