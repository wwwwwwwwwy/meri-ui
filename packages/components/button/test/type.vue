<template>
  <m-button type="primary" size="medium">主要按钮</m-button>
  <m-button type="primary" size="medium" icon="IconMeriComponentButtonAdd">
    主要按钮
  </m-button>
  <m-button type="default" size="medium">默认按钮</m-button>
  <m-button type="default" size="medium" icon="IconMeriComponentButtonAdd">
    默认按钮
  </m-button>
  <m-button type="danger" size="medium">警示按钮</m-button>
  <m-button type="danger" size="medium" icon="IconMeriComponentButtonAdd">
    警示按钮
  </m-button>
  <m-button type="text" size="medium">文字按钮</m-button>
  <m-button type="text" size="medium" icon="IconMeriComponentButtonAdd">
    文字按钮
  </m-button>
  <m-button type="link" size="medium" >链接按钮</m-button>
  <m-button type="link" size="medium" icon="IconMeriComponentButtonAdd">
    链接按钮
  </m-button>
  <m-button type="icon" icon="IconMeriComponentButtonAdd" size="medium">图标按钮</m-button>
  <m-button type="icon" icon-bg icon="IconMeriComponentButtonAdd" size="medium">图标按钮</m-button>
  <br />
  <br />
  <m-button type="text" >
    <template #icon>
      <IconMeriComponentButtonAdd style="margin-right: 4px"  :size="16" :color="'#1B2129'" :hoverColor="'#1B2129'" ></IconMeriComponentButtonAdd>
    </template>
    图标按钮
  </m-button>
  <br />
</template>
<script lang="ts">
  import { defineComponent, ref } from "vue";
  import { IconMeriComponentButtonAdd } from 'meri-icon'
  import "meri-icon/lib/style.css"
  export default defineComponent({
    components:{ IconMeriComponentButtonAdd },
    setup() {
    },
  });
</script>
