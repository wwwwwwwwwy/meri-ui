<template>
  <div class="select">
    <section>
      <div>基础用法</div>
      <m-date-picker
          caption="筛选时间："
          v-model="selectValue1"
          @change="handleChange"
          format="YYYY-MM-DD"
          class="test"
          id="111"
          :popoverAttrs="{popoverClass:'test333'}"
      ></m-date-picker>
    </section>
    <section>
      <div>带默认值</div>
      <m-date-picker
          v-model="selectValue2"
          @change="handleChange"
      ></m-date-picker>
    </section>
    <section>
      <div>报错信息</div>
      <m-date-picker
          v-model="selectValue1"
          errorInfo="必填项不可为空"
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
      selectValue2: '2021.09.22',
    }
  },
  methods: {
    handleChange(value) {
      console.log("时间变更2222", `value:${value}`, `this.selectValue1:${this.selectValue1}`);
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