<!--
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2022-07-15 18:39:55
-->
<template>
  <!-- <m-transfer :data="transferData.treeData" :linkage="true" @change="handleChange"
    :selectedIds="transferData.selectedIds"></m-transfer> -->
  <m-tree :data="transferData.treeData" :linkage="true" :selectedIds="transferData.selectedIds" multiple></m-tree>

</template>

<script lang="ts">
import { defineComponent, reactive, ref } from 'vue';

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
                { id: '12', name: '一二级2', checked: 'uncheck' },
                { id: '121', name: '一二级3', checked: 'uncheck' },
                { id: '122', name: '一二级4', checked: 'uncheck' },
                {
                  id: '1321', name: '二级1', open: true, checked: 'uncheck',
                  children: [
                    { id: '13', name: '二三级2', checked: 'uncheck' },
                    { id: '131', name: '二三级3', checked: 'uncheck' },
                    { id: '132', name: '二三级4', checked: 'uncheck' },
                  ]
                }
              ]
            },
            {
              id: '2', name: '一级2', open: true, checked: 'uncheck',
              children: [
                { id: '222', name: '二二级2', checked: 'uncheck', disabled: true },
                { id: '2221', name: '二二级1', checked: 'uncheck' },
                { id: '2222', name: '二二级3', checked: 'uncheck' }
              ]
            },
            {
              id: '3', name: '一级3', open: true, checked: 'uncheck',
              children: [
                { id: '3220', name: '三二级0', checked: 'uncheck' },
                { id: '3221', name: '三二级1', checked: 'uncheck' },
                { id: '322', name: '三二级2', checked: 'uncheck' }
              ]
            }
          ]
        }
      ],
      value: '',
      selectedIds: [] as string[]
    })

    const handleChange = (row, data) => {
      console.log(row, data)
    }

    transferData.selectedIds = ['1321', '12']
    return { transferData, handleChange };
  }
});
</script>

<style lang="less" scoped>
.appmain {
  padding: 50px 100px;
}
</style>
