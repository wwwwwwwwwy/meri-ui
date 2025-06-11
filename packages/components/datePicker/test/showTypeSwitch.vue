<template>
  <div class="select">
    <section>
      <div>单个日期</div>
      <m-date-picker
          showTypeSwitch
          v-model="selectValue1"
          @change="handleChange"
      ></m-date-picker>
    </section>
    <section>
      <div>日期范围</div>
      <m-date-picker
          showTypeSwitch
          typeSwitchRange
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