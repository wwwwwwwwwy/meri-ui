<template>
  <div class="select">
    <section>
      <div>自定义右侧标签</div>
      <m-cascader
          :options="list"
      ></m-cascader>
    </section>
    <section>
      <div>节点完全自定义</div>
      <m-cascader
          :options="list1"
      >
        <template #default="data">
          {{data.id}} - 自定义节点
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

let selectValue = ref('1-2');

const list = ref([
  {
    id: '1',
    name: '选项1选项1选项1选项1选项1选项1选项1',
    label: {
      text: '10',
    },
    children: [
      {
        id: '1-1',
        name: '选项1-1',
        label: {
          text: '10',
          style: {
            fontSize: '20px',
            color: 'red'
          }
        },
        children: [
          {
            id: '1-1-1',
            name: '选项1-1-1',
            disabled: true,
            label: {
              text: '10',
            },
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
])

const list1 = ref([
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
            disabled: true,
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
])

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
