<template>
  <m-input-number placeholder="输入数字" @focus="blur"></m-input-number>
  <m-input-number placeholder="输入数字" controls="operator" :step="2"></m-input-number>
  <m-input-number placeholder="输入数字" controls="arrow" :step="6"></m-input-number>
</template>

<script>
export default {
  methods:{
    blur(){
      console.log('21')
    }
  }
}
</script>
