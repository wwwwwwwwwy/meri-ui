<template>
  <div>
    <m-checkbox v-model="value">checkbox</m-checkbox>
    <div>
      <div v-for="(item, index) in lists" :key="index">
        <m-checkbox v-model="item.state">checkbox</m-checkbox>
      </div>
    </div>
  </div>
</template>


<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  setup() {
    let value = ref("checked");
    const click = (state: string, e: Event) => {
      value.value = state;
    };

    let lists = ref(
      ["checked", "uncheck", "notNull"].map((state) => ({ state }))
    );

    return { click, value, lists };
  },
});
</script>
