<!--
 * @Author: Devin
 * @Date: 2022-07-06 10:09:28
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-06 10:28:21
-->
<template>
  <div class="bp-page-simple">
    <jumper size="mini" :pages="pages" :currentPage="currentPage" :disabled="disabled" tmpString="{jumper}" @change="change"></jumper>
    <li class="bp-page-item simple-separator">/</li>
    <li class="bp-page-item" v-text="pages"></li>
  </div>
</template>

<script setup>
import jumper from "./jumper.vue";

const props = defineProps({
  currentPage: { type: [Number, String], default: 1 },
  pages: { type: [Number, String], default: 0 },
  disabled: { type: Boolean, default: false },
});

const emit = defineEmits(["change"]);

const change = (type, val) => {
  emit("change", type, Number(val));
};
</script>

<script>
export default { name: "bp-paginoation-simple" };
</script>
