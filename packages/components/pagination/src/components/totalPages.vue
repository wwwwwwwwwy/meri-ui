<!--
 * @Author: Devin
 * @Date: 2022-07-06 10:09:28
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-06 10:28:38
-->
<template>
  <div class="bp-page-totalPages">
    <p class="page-text" v-text="text"></p>
  </div>
</template>

<script setup>
import { ref, watchEffect } from "vue";

const props = defineProps({
  value: { type: Number, default: 0 },
  tmpString: { type: String, default: "" },
});

const paramsStr = "{totalPages}";
const text = ref("");

watchEffect(() => {
  text.value = props.tmpString.replace(paramsStr, props.value);
});
</script>

<script>
export default { name: "bp-page-totalPages" };
</script>
