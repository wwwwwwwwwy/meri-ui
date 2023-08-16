<template>
  <m-input-number v-model="dataVal" placeholder="输入数字" :precision="15"></m-input-number>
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