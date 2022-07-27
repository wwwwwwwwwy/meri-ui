<template>
<!-- /operator 是两侧有button的按钮 operatorIcon两侧只有图标的类型  rightButton 是右侧带单位输入框 -->
  <m-input-number placeholder="输入数字" controls="operator" :step="2"></m-input-number>
  <m-input-number placeholder="输入数字" controls="operatorIcon" :step="2"></m-input-number>
  <m-input-number placeholder="输入数字" controls="rightButton" :step="6">
     <template #suffix>
        元
      </template>
  </m-input-number>
</template>

<script>
export default {
  methods:{
    blur(){
      console.log('211')
    }
  }
}
</script>
