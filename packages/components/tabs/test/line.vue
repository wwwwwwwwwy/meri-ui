<template>
  <m-tabs :data="items" v-model="on"></m-tabs>
  medium
  <div style="width: 100%"/>
  <m-tabs :data="items" v-model="on" size="large">

  </m-tabs>
  large

</template>


<script lang="ts">
import {createVNode, defineComponent, ref, h} from "vue";
import MLogo from "../../logo";

export default defineComponent({
  setup() {

    const types = ref([
      "medium",
      "large"
    ])

    const items = ref<any[]>([
      {
        id: "1",
        name: `标签一1221`,
        disabled: false,
      },
      {
        id: "2",
        name: `标签二`,
        disabled: false,
      },
      {
        id: "3",
        name: `标签三`,
        disabled: false,
        renderSlot: {
          html: `<div>(<span style="color: red">23</span>/100)</div>`,

        }
      },
      {
        id: "4",
        name: `标签四`,
        disabled: false,
        tip: 4,
        renderSlot: {
          component: h(MLogo, {count: 10}),
          style: "margin: 0 0px 4px 8px"
        },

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
