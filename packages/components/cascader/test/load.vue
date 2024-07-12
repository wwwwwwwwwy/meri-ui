<template>
  <div
      ref="cascaderRef"
      class="select">
    <section>
      <div>单选-仅末级可选</div>
      <m-cascader
          :teleportTo="cascaderRef"
          :options="list"
          :loadData="loadData"
      ></m-cascader>
    </section>
    <section>
      <div>单选-任一层级可选</div>
      <m-cascader
          checkStrictly
          :teleportTo="cascaderRef"
          :options="list"
          :loadData="loadData"
      ></m-cascader>
    </section>
    <section>
      <div>多选-仅支持checkStrictly为true(子父级不联动)</div>
      <m-cascader
          v-model="selectValue2"
          multiple
          checkStrictly
          :options="list"
          caption="标签标签"
          :maxTagWidth="78"
          :loadData="loadData"
      ></m-cascader>
    </section>
  </div>
</template>
<script
    setup
    lang="ts"
>
import {ref} from 'vue'

let cascaderRef = ref(null)

let selectValue = ref('1-2');
const selectValue2 = ref([])

let list = ref([
  {
    id: '1',
    name: '选项1选项1选项1选项1选项1选项1选项1',
    isLeaf: false
  },
  {
    id: '2',
    name: '选项2',
    isLeaf: false
  },
])

const loadData = (selectedOptions) => {
  const targetOption = selectedOptions[selectedOptions.length - 1];
  return new Promise((resolve) => {
    setTimeout(() => {
      if (targetOption.id !== '2-2-1') {
        targetOption.children = [
          {
            id: `${targetOption.id}-1`,
            name: `${targetOption.id}-1`,
          },
          {
            id: `${targetOption.id}-2`,
            name: `${targetOption.id}-2`,
          },
        ]
      }
      resolve(true)
    }, 1000)
  })
}
</script>
<style
    lang="less"
    scoped
>
.select {
  display: flex;
  //justify-content: space-between;
  font-size: var(--font-m);
  flex-wrap: wrap;

  & > section {
    margin-right: 20px;
    margin-bottom: 20px;

    > div {
      margin-bottom: 5px;
    }
  }
}
</style>
