<template>
  <div class="select">
    <section>
      <div>基础用法</div>
      <m-transfer
          :linkage="true"
          :data="transferData.treeData"
          v-model="transferData.selectedIds"
          @change="handleChange"
          @clear="handleClear"
      >
        <template v-slot:nodePrefix="node">
          <span v-if="!node.children || node.children.length===0" style="display:inline-block;height: 6px;width: 6px;border-radius: 3px;margin-right: 8px;background-color: #FFB800;vertical-align: middle"></span>
        </template>
      </m-transfer>
    </section>
    <section>
      <div>设置默认选中项</div>
      <m-transfer
          :linkage="true"
          :data="transferData1.treeData"
          v-model="transferData1.selectedIds"
          @change="handleChange"
      ></m-transfer>
    </section>
  </div>
</template>

<script lang="ts">
import {defineComponent, reactive} from 'vue';
import {TreeNode} from '../src/TransferProps';

export default defineComponent({
  setup() {
    const transferData = reactive({
      treeData: [
        {
          id: '0', name: '顶级', open: true, checked: 'uncheck',
          children: [
            {
              id: '1', name: '一级1', open: true, checked: 'uncheck',
              children: [
                {id: '12', name: '一二级2', checked: 'uncheck'},
                {id: '121', name: '一二级3', checked: 'uncheck'},
                {id: '122', name: '一二级4', checked: 'uncheck'},
                {
                  id: '1321', name: '二级1', open: true, checked: 'uncheck',
                  children: [
                    {id: '13', name: '二三级2', checked: 'uncheck'},
                    {id: '131', name: '二三级3', checked: 'uncheck'},
                    {id: '132', name: '二三级4', checked: 'uncheck'},
                  ]
                }
              ]
            },
            {
              id: '2', name: '一级2', open: true, checked: 'uncheck',
              children: [
                {id: '222', name: '二二级2', checked: 'uncheck', disabled: true},
                {id: '2221', name: '二二级1', checked: 'uncheck'},
                {id: '2222', name: '二二级3', checked: 'uncheck'}
              ]
            },
            {
              id: '3', name: '一级3', open: true, checked: 'uncheck',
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

    setTimeout(() => {
      transferData1.treeData = [
        {
          id: '0', name: '顶级', open: true, checked: 'checked',
          children: [
            {
              id: '1', name: '一级1', open: true, checked: 'uncheck',
              children: [
                {id: '12', name: '一二级2', checked: 'uncheck'},
                {id: '121', name: '一二级3', checked: 'uncheck'},
                {id: '122', name: '一二级4', checked: 'uncheck',disabled: true},
                {
                  id: '1321', name: '二级1', open: true, checked: 'uncheck',
                  children: [
                    {id: '13', name: '二三级2', checked: 'uncheck'},
                    {id: '131', name: '二三级3', checked: 'uncheck'},
                    {id: '132', name: '二三级4', checked: 'uncheck'},
                  ]
                }
              ]
            },
            {
              id: '2', name: '一级2', open: true, checked: 'uncheck',
              children: [
                {id: '222', name: '二二级2', checked: 'uncheck', disabled: true},
                {id: '2221', name: '二二级1', checked: 'uncheck'},
                {id: '2222', name: '二二级3', checked: 'uncheck'}
              ]
            },
            {
              id: '3', name: '一级3', open: true, checked: 'uncheck',
              children: [
                {id: '3220', name: '三二级0', checked: 'uncheck'},
                {id: '3221', name: '三二级1', checked: 'uncheck'},
                {id: '322', name: '三二级2', checked: 'uncheck'}
              ]
            }
          ]
        }
      ]
      transferData1.selectedIds = ['12']
    }, 1000)

    const handleChange = (row: TreeNode, selectNode: Array<TreeNode>) => {
      console.log(row, selectNode)
    }

    const handleClear = (e:Event) => {
      console.log("点击右上角清空按钮",e)
    }

    return {transferData, transferData1, handleChange,handleClear};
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
