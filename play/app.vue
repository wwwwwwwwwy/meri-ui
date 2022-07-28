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

    <m-cascader :options="list"/>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  setup() {
    const list = ref([
      {
        id: "f",
        name: "水果",
        children:[
          {
            id:"11",
            name:"苹果"
          },
          {
            id:"12",
            name:"香蕉"
          }
        ]
      },
      {
        id: "d",
        name: "动物",
        children:[
          {
            id:"22",
            name:"狗"
          },
          {
            id:"23",
            name:"猫"
          },
        ]
      },
    ]);

    const clickItem = (...argu: any) => console.log(argu);

    return { list, clickItem };
  },
});
</script>
