<template>
  <m-input-num v-model="dataVal" placeholder="输入数字" controls="operator" size='medium'></m-input-num>
  <m-input-num v-model="dataVal" placeholder="输入数字" controls="operator" size='large'></m-input-num>
</template>
<script>
export default {
  data() {
    return {
      dataVal: 10,
    };
  },
  methods:{
    blur(){
      console.log('211')
    }
  }
}
</script>

