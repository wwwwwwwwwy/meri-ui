<template>
  <div class="select">
    <section>
      <div>基础用法</div>
      <m-date-picker
          type="daterange"
          v-model="selectValue1"
          @change="handleChange"
          :beforeConfirmClick="beforeConfirmClick"
      ></m-date-picker>
    </section>
  </div>
</template>
<script lang="ts">
import {defineComponent, ref} from "vue";
import {$Message} from "@/components";

export default defineComponent({
  data() {
    return {
      selectValue1: '',
    }
  },
  methods: {
    handleChange(value) {
      console.log("时间变更", value);
    },
    beforeConfirmClick(value, done) {
      console.log('222222222:', value)
      if (value.includes('2024.12.11')) {
        $Message.error('不允许选择2024.12.11')
      } else {
        done()
      }
    }
  }
});
</script>
<style
    lang="less"
    scoped
>
.select {
  display: flex;
  justify-content: space-between;
  font-size: var(--font-m);

  & > section {
    margin-right: 20px;

    > div {
      margin-bottom: 5px;
    }
  }
}
</style>