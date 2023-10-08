<!--
 * @Author: qiaoyingchun yilia_qiaoyingchun@163.com
 * @Date: 2023-09-07 16:56:43
 * @LastEditors: qiaoyingchun yilia_qiaoyingchun@163.com
 * @LastEditTime: 2023-10-08 16:27:47
 * @FilePath: \meri-ui\packages\components\inputNumber\test\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
<!-- /operator 是两侧有button的按钮 operatorIcon两侧只有图标的类型  rightButton 是右侧带单位输入框 -->
  <m-input-number v-model="dataVal" placeholder="输入数字" controls="operator" :step="2" :autofocus="false"></m-input-number>
  <m-input-number v-model="dataVal" placeholder="输入数字" controls="operatorIcon" :step="2" ></m-input-number>
  <m-input-number textAlign='left' placeholder="输入数字" controls="rightButton" :step="6">
     <template #suffix>
        元
      </template>
  </m-input-number>
  <input type="number" autocomplete="off" title="" />
</template>

<script>
export default {
  data() {
    return {
      dataVal: '',
    };
  },
  methods:{
    blur(){
      console.log('211')
    }
  }
}
</script>
