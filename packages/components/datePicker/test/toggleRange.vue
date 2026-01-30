<template>
  <div class="select">
    <section>
      <m-date-picker
          :type="type"
          v-model="selectValue1"
          @change="handleChange"
          :toggleRange="true"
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
      selectValue2: '2025.06',
      type: 'month',
    }
  },
  computed: {

  },
  methods: {
    handleChange(value) {
      console.log("时间变更2222", `value:${value}`, `this.selectValue1:${this.selectValue1}`);
    },
  },
  mounted() {
    // setInterval(() => {
    // 	this.type = this.type === 'daterange' ? 'date' : 'daterange';
    // 	console.log('type', this.type);
    // }, 1000);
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