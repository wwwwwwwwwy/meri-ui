<template>
  <m-tabs :data="items" type="segment" v-model="on" size="large"></m-tabs>
  large
  <div style="width: 100%"/>
  <m-tabs :data="items" type="segment" v-model="on" size="medium"></m-tabs>
  medium
  <div style="width: 100%"/>
  <m-tabs :data="items" type="segment" v-model="on" size="small"></m-tabs>
  small
  <div style="width: 100%"/>
  <m-tabs :data="items" item-width="150" type="segment" v-model="on" size="small"></m-tabs>
  small 自定义 item宽度
</template>


<script lang="ts">
import {defineComponent, ref} from "vue";

export default defineComponent({
  setup() {

    const types = ref([
      "medium",
      "large"
    ])

    const items = ref<any[]>([
      {
        id: "1",
        name: `标签一`,
        disabled: false,
      },
      {
        id: "2",
        name: `标签二`,
        disabled: false,
      },
      {
        id: "3",
        name: `选项二二二二`,
        disabled: false,
      },
      {
        id: "4",
        name: `标签四`,
        disabled: false,
        tip: 4,
      },
      {
        id: "5",
        name: `标签五`,
        disabled: true,
      },
    ]);

    const on = ref("3");


    return {items, on, types};
  },
});
</script>
