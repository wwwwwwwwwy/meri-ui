<template>
  <m-input v-model="value" prefix-icon="IconMeriActionSearch">
  </m-input>
  <m-input v-model="value" suffixIcon="IconMeriActionSearch">
  </m-input>

  <m-input v-model="value" :clear="true">
    <template #prefix>
      <IconMeriActionSearch  :size="16"  ></IconMeriActionSearch>
    </template>
  </m-input>
  <m-input v-model="value" :clear="true">
    <template #suffix>
      <IconMeriActionSearch  :size="16"  ></IconMeriActionSearch>
    </template>
  </m-input>
  value:{{ value }}
</template>



<script lang="ts">
import { defineComponent, ref } from "vue";
import { IconMeriActionAdd,IconMeriActionSearch  } from 'meri-icon'
import "meri-icon/lib/style.css"
export default defineComponent({
  components:{IconMeriActionAdd,IconMeriActionSearch},
  setup() {
    const value = ref("");
    return { value };
  },
});
</script>


<style lang="less" scoped>
.icon {
  cursor: pointer;
}
</style>
