<template>
  <div class="select">
    <section>
      <m-modal
          type="full"
          v-model:visible="show"
          appendTo="#app"
          :autoClose="false"
          @close="show = false"
      >
        <template #content>
          <m-transfer
              ref="transferTreeInstance"
              v-model="selectedIds"
              :data="treeDateResult"
              virtual
              :item-height="40"
          >
          </m-transfer>
        </template>
      </m-modal>
      <m-button type="primary" @click="show = true" style="margin-right: 20px">测试打开大数据量弹窗</m-button>

    </section>
  </div>
</template>
<script lang="ts">
import {defineComponent, nextTick, ref} from 'vue';
import {TreeNode} from '../src/TransferProps';
import treeData from './mock(1).json'
import MButton from "../../button";

export default defineComponent({
  components: {MButton},
  setup() {
    let selectedIds = ref([])
    const treeDataList = [treeData.data]
    const allTreeSelect = ref([])
    const treeDateResult = ref([])
    const show = ref(false)

    const handleTreeCheck = (treeDataList) => {
      treeDataList.forEach((item, index) => {
        // XXX: 组件回显时树节点展开有问题
        // item.open = item?.children?.length && index === 0;
        item.name = item.localName;
        // const isInBlackList = item.objType === 'space' && blackListIds.includes(item.id);
        // item.checked = isInBlackList ? 'checked' : 'uncheck';

        // if (isInBlackList) {
        allTreeSelect.value.push(item.id);
        // }

        if (item?.children?.length) {
          handleTreeCheck(item.children);
        }
      });
    };

    handleTreeCheck(treeDataList)

    nextTick(() => {
    treeDateResult.value = treeDataList
    selectedIds.value = allTreeSelect.value

    })


    return {treeDataList, selectedIds, treeDateResult,show};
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
