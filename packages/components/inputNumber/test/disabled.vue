<template>
  <m-input-number v-model="value1" placeholder="输入数字" disabled></m-input-number>
  <m-input-number v-model="value2"  placeholder="输入数字" controls="operator" :max="20.33" :min="18"></m-input-number>
  <m-input-number v-model="value3"  placeholder="输入数字" controls="operatorIcon" :max="20.0330" :min="18"></m-input-number>
</template>
<script lang="ts" setup>
import { ref } from 'vue';

const value1 = ref(66)
const value2 = ref(18)
const value3 = ref(20)
</script>