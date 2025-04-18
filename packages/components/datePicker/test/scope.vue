<template>
  <div class="select">
    <section>
      <div>基础用法</div>
      <m-date-picker
          scopeDisabledTipsText="禁用提示文案"
          scope="2024.03.04-2026.03.20"
          v-model="selectValue1"
          @change="handleChange"
      ></m-date-picker>
    </section>
    <section>
      <div>基础用法</div>
      <m-date-picker
          type="month"
          scopeDisabledTipsText="禁用提示文案"
          scope="2024.03-2026.03"
          v-model="selectValue2"
          @change="handleChange"
      ></m-date-picker>
    </section>
  </div>

</template>

<script lang="ts">
import {defineComponent, ref} from "vue";

export default defineComponent({
  data() {
    return {
      selectValue1: '',
      selectValue2: '',
    }
  },
  methods: {
    handleChange(value) {
      console.log("时间变更", value);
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