<!--
 * @Author: zhangxueting
 * @Date: 2022-05-09 09:27:22
 * @LastEditors: zhangxueting
 * @LastEditTime: 2022-07-20 19:40:33
 * @Description: file content
-->
<template>
  <div>
    <m-dropdown type="primary" :width="200" :items="list" @itemClick="clickItem"
      >primary
    </m-dropdown>

    <m-dropdown :width="200" :items="list" @itemClick="clickItem"
      >default
    </m-dropdown>

    <m-dropdown type="link" :width="200" :items="list" @itemClick="clickItem"
      >link
    </m-dropdown>

    <m-dropdown type="text" :width="200" :items="list" @itemClick="clickItem"
      >text
    </m-dropdown>

    <m-dropdown
      type="primary"
      splitButton="true"
      :width="200"
      :items="list"
      @itemClick="clickItem"
      >primary + splitButton
    </m-dropdown>

    <m-dropdown
      :width="200"
      splitButton="true"
      :items="list"
      @itemClick="clickItem"
      >default + splitButton
    </m-dropdown>

    <m-dropdown
      type="link"
      splitButton="true"
      :width="200"
      :items="list"
      @itemClick="clickItem"
      >link + splitButton
    </m-dropdown>

    <m-dropdown
      type="text"
      splitButton="true"
      :width="200"
      :items="list"
      @itemClick="clickItem"
      >text + splitButton
    </m-dropdown>

    <!-- <m-radio modelValue="uncheck" disabled="true">未选中</m-radio> -->

    <checkbox />

    <!-- <radioGroup /> -->

    <radio />
    <!-- <tabs /> -->

  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import checkbox from '../packages/components/checkbox/test/state.vue'
import radio from '../packages/components/radio/test/model.vue'
import radioGroup from '../packages/components/radioGroup/test/state.vue'
import tabs from '../packages/components/tabs/test/demo.vue'

export default defineComponent({
  components: {
    checkbox,
    radio,
    radioGroup,
    tabs
  },
  setup() {
    const list = ref([
      {
        id: 1,
        name: 11,
      },
      {
        id: 1,
        name: 22,
      },
      {
        id: 1,
        name: 33,
      },
    ]);

    const clickItem = (...argu: any) => console.log(argu);

    return { list, clickItem };
  },
});
</script>
