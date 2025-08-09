<template>
  <!-- /operator 是两侧有button的按钮 operatorIcon两侧只有图标的类型  rightButton 是右侧带单位输入框 -->
  <m-input-num v-model="dataVal" placeholder="输入数字" controls="operator" :step="2" :autofocus="false" :errorText="'这有一个错误'"></m-input-num>
  <m-input-num v-model="dataVal" placeholder="输入数字" controls="operatorIcon" :step="2" :errorText="'这有一个错误'"></m-input-num>
  <m-input-num v-model="dataVal" placeholder="输入数字" controls="normal" :step="2" :errorText="'这有一个错误'"></m-input-num>
  <m-input-number textAlign='left' placeholder="输入数字" controls="rightButton" :step="6" :errorText="'这有一个错误'">
    <template #suffix>
      元
    </template>
  </m-input-number>

  {{ dataVal }}
</template>

<script>
export default {
  data() {
    return {
      dataVal: "24",
    };
  },
  methods: {
    blur() {
      console.log('211')
    }
  }
}
</script>