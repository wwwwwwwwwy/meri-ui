<template>
  <div
      ref="cascaderRef"
      class="select">
    <section>
      <div>基础用法</div>
      <m-cascader
          multiple
          v-model="selectValue"
          :options="list"
          @change="handleChange"
      >
        <template #trigger={list}>
          <div>
            <m-button>自定义触发器</m-button>
            <m-tag
                v-for="item in list"
                :key="item.id"
                color="#1B2129"
                bg-color="#E8ECF0"
                size="small">{{item.name}}
            </m-tag>
          </div>
        </template>
      </m-cascader>
    </section>
  </div>
</template>
<script
    setup
    lang="ts"
>
import {ref} from 'vue'

let cascaderRef = ref(null)

let selectValue = ref([]);

let selectList = ref([])

const list = ref([
  {
    id: '1',
    name: '选项1选项1选项1选项1选项1选项1选项1',
    children: [
      {
        id: '1-1',
        name: '选项1-1',
        children: [
          {
            id: '1-1-1',
            name: '选项1-1-1',
            children: [
              {
                id: '1-1-1-1',
                name: '选项1-1-1-1',
              }
            ]
          }
        ]
      },
      {
        id: '1-2',
        name: '选项1-2'
      },
      {
        id: '1-3',
        name: '选项1-3'
      }
    ]
  },
  {
    id: '2',
    name: '选项2',
    children: [
      {
        id: '2-1',
        name: '选项2-1'
      },
      {
        id: '2-2',
        name: '选项2-2'
      },
      {
        id: '2-3',
        name: '选项2-3'
      }
    ]
  },
  {
    id: '3',
    name: '选项3',
    children: [
      {
        id: '3-1',
        name: '选项3-1',
      },
      {
        id: '3-2',
        name: '选项3-2',
      },
      {
        id: '3-3',
        name: '选项3-3',
      }
    ]
  },
  {
    id: '4',
    name: '选项1选项1选项1选项1选项1选项1选项1',
  },
  {
    id: '5',
    name: '选项2',
  },
  {
    id: '6',
    name: '选项3',
  },
])

const handleChange = (v: any) => {
  selectList.value = v.value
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
