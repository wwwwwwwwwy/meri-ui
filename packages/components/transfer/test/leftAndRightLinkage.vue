<template>
  <div class="select">
    <section>
      <div>基础用法</div>
      <m-transfer
          :leftAndRightLinkage="false"
          :linkage="true"
          :data="transferData.treeData"
          v-model="transferData.selectedIds"
          @change="handleChange"
          @clear="handleClear"
      >
        <template v-slot:nodePrefix="node">
          <span>{{ node.id }}</span>
        </template>
        <template #leftFilter>
          <div>
            <div>自定义筛选插槽：</div>
            <m-select
                prefix="筛选:"
                v-model="selectData.value"
                :options="selectData.list"
                @change="handleSelectChange"
            >
            </m-select>
            <m-select
                prefix="源数据:"
                v-model="selectData.value1"
                :options="selectData.list"
                @change="handleSelectChange1"
            >
            </m-select>
          </div>
        </template>
      </m-transfer>
    </section>
  </div>
</template>
<script lang="ts">
import {defineComponent, reactive} from 'vue';
import {TreeNode} from '../src/TransferProps';
import {testList} from '../../select/./test/test'

export default defineComponent({
  setup() {
    const transferData = reactive({
      treeData: [
        {
          id: '0', name: '顶级', open: false, checked: 'uncheck',
          children: [
            {
              id: '1', name: '一级1', open: false, checked: 'uncheck',
              children: [
                {id: '12', name: '一二级2', checked: 'uncheck'},
                {id: '121', name: '一二级3', checked: 'uncheck'},
                {id: '122', name: '一二级4', checked: 'uncheck'},
                {
                  id: '1321', name: '二级1', open: false, checked: 'uncheck',
                  children: [
                    {id: '13', name: '二三级2', checked: 'uncheck'},
                    {id: '131', name: '二三级3', checked: 'uncheck'},
                    {id: '132', name: '二三级4', checked: 'uncheck'},
                  ]
                }
              ]
            },
            {
              id: '2', name: '一级2', open: false, checked: 'uncheck',
              children: [
                {id: '222', name: '二二级2', checked: 'uncheck'},
                {id: '2221', name: '二二级1', checked: 'uncheck'},
                {id: '2222', name: '二二级3', checked: 'uncheck'}
              ]
            },
            {
              id: '3', name: '一级3', open: false, checked: 'uncheck',
              children: [
                {id: '3220', name: '三二级0', checked: 'uncheck'},
                {id: '3221', name: '三二级1', checked: 'uncheck'},
                {id: '322', name: '三二级2', checked: 'uncheck'}
              ]
            }
          ]
        }
      ],
      value: '',
      selectedIds: []
    })

    const transferData1 = reactive({
      treeData: [],
      value: '',
      selectedIds: []
    })

    const selectData = reactive({
      value: '',
      value1: '',
      list: testList
    })


    const handleChange = (row: TreeNode, selectNode: Array<TreeNode>) => {
      console.log(row, selectNode)
    }

    const handleClear = (e: Event) => {
      console.log("点击右上角清空按钮", e)
    }

    const handleSelectChange = () => {
      transferData.treeData = [
        {
          id: '0', name: '顶级', open: true, checked: 'uncheck',
          children: [
            {
              id: '1', name: '一级1', open: false, checked: 'uncheck',
              children: [
                {id: '12', name: '一二级2', checked: 'uncheck'},
                {id: '121', name: '一二级3', checked: 'uncheck'},
                {id: '122', name: '一二级4', checked: 'uncheck'},
                {
                  id: '1321', name: '二级1', open: false, checked: 'uncheck',
                  children: [
                    {id: '13', name: '二三级2', checked: 'uncheck'},
                    {id: '131', name: '二三级3', checked: 'uncheck'},
                    {id: '132', name: '二三级4', checked: 'uncheck'},
                  ]
                }
              ]
            },
          ]
        }
      ]
    }

    const handleSelectChange1 = () => {
      selectData.value = ''
      setTimeout(() => {
        transferData.treeData = [
          {
            id: '0', name: '顶级', open: true, checked: 'uncheck',
            children: [
              {
                id: '1', name: '一级1', open: false, checked: 'uncheck',
                children: [
                  {id: '12', name: '一二级2', checked: 'uncheck'},
                  {id: '121', name: '一二级3', checked: 'uncheck'},
                  {id: '122', name: '一二级4', checked: 'uncheck'},
                  {
                    id: '1321', name: '二级1', open: false, checked: 'uncheck',
                    children: [
                      {id: '13', name: '二三级2', checked: 'uncheck'},
                      {id: '131', name: '二三级3', checked: 'uncheck'},
                      {id: '132', name: '二三级4', checked: 'uncheck'},
                    ]
                  }
                ]
              },
              {
                id: '2', name: '一级2', open: false, checked: 'uncheck',
                children: [
                  {id: '222', name: '二二级2', checked: 'uncheck'},
                  {id: '2221', name: '二二级1', checked: 'uncheck'},
                  {id: '2222', name: '二二级3', checked: 'uncheck'}
                ]
              },
              {
                id: '3', name: '一级3', open: false, checked: 'uncheck',
                children: [
                  {id: '3220', name: '三二级0', checked: 'uncheck'},
                  {id: '3221', name: '三二级1', checked: 'uncheck'},
                  {id: '322', name: '三二级2', checked: 'uncheck'}
                ]
              }
            ]
          }
        ]

      }, 300)
    }

    return {
      transferData,
      transferData1,
      handleChange,
      handleClear,
      selectData,
      handleSelectChange,
      handleSelectChange1
    };
  }
});
</script>
<style lang="less">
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
