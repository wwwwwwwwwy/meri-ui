<template>
  <div class="select">
    <section>
      <div>基础用法</div>
      <m-date-picker
          ref="range22"
          type="daterange"
          v-model="selectValue1"
          @change="handleChange"
          @rangSelected="handleRangSelected"
      >
        <template #footerOperate>
          <div @click="handleLock">{{ isLock ? '解除锁定' : '锁定周期' }}</div>
        </template>
      </m-date-picker>
    </section>
  </div>
</template>
<script
    lang="ts"
    setup>
import {defineComponent, ref} from "vue";
import dayjs from "dayjs";

const isLock = ref(false)
const selectValue1 = ref('')
const range22 = ref(null)

const handleChange = (value) => {
  console.log("时间变更", value);
}
const handleRangSelected = ({startTime, endTime}) => {
  if (!isLock.value) return
  if (startTime && !endTime) {
    endTime = dayjs(startTime).add(5, 'day').format('YYYY.MM.DD')
    range22.value.handleSetRangeSelected({startTime, endTime})
  }
}
const handleLock = () => {
  isLock.value = !isLock.value
}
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