<template>
  <div class="select">
    <section>
      <div>基础用法</div>
      <m-date-picker
          type="daterange"
          v-model="selectValue1"
          @change="handleChange"
          :beforeConfirmClick="beforeConfirmClick"
          :forbidPanelHide="forbidPanelHide"
      ></m-date-picker>
    </section>
    <m-modal
        type="error"
        v-model:visible="showError"
        :title="'默认的警告弹窗'"
        :content="'底部样式可以自定义，标题可以没有，只有内容'"
    >
      <template #footer>
        <div class="footers">
          <m-button @click="showError = false">取消</m-button>
          <m-button
              @click="handleConfim"
              type="primary">确定
          </m-button>
        </div>
      </template>
    </m-modal>
  </div>
</template>
<script lang="ts">
import {defineComponent, ref} from "vue";
import {$Message} from "@/components";

export default defineComponent({
  data() {
    return {
      selectValue1: '',
      forbidPanelHide: false,
      showError: false
    }
  },
  methods: {
    handleChange(value) {
      console.log("时间变更", value);
    },
    beforeConfirmClick(value, done) {
      console.log('222222222:', value)
      if (value.includes('2024.12.11')) {
        this.showError = true
        this.forbidPanelHide = true;
      } else {
        this.forbidPanelHide = false
        done()
      }
    },
    handleConfim() {
      this.showError = false
      this.forbidPanelHide = false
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