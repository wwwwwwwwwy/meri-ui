<template>
  <div
      ref="modal"
      class="select">
    <!-- <div v-if="isShow" style="width: 100px; height: 300px"></div> -->
    <section>
      <div>单选选择器</div>
      <m-select
          v-model="selectValue"
          :teleport="modal"
          :beforeClickItem="beforeClick"
          :options="list"
          class="test"
          id="1111"
          popoverClass="test2222"
      >
      </m-select>
    </section>
    <section>
      <div>可清空</div>
      <m-select
          v-model="selectValue"
          :options="list"
          clearable></m-select>
    </section>
    <section>
      <div>前置标签</div>
      <m-select
          ref="select"
          v-model="selectValue"
          :options="list"
          prefix="设备状态："></m-select>
    </section>
  </div>
</template>
<script
    setup
    lang="ts">
import {onMounted, ref} from 'vue'
import {testList} from './test'

const selectValue = ref('999')
const list = ref(testList)
const isShow = ref(false)

const modal = ref(null)

const beforeClick = (el: any, done: () => void) => {
  console.log('el', el)
  done()
}

onMounted(() => {
  setTimeout(() => {
    isShow.value = true
  }, 3000)
})
</script>
<style
    lang="less"
    scoped>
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
