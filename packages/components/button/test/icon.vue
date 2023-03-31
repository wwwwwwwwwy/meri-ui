<!--
 * @Author: qiaoyingchun yilia_qiaoyingchun@163.com
 * @Date: 2022-07-27 16:50:08
 * @LastEditors: qiaoyingchun yilia_qiaoyingchun@163.com
 * @LastEditTime: 2023-03-31 19:12:20
 * @FilePath: \meri-ui\packages\components\button\test\icon.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <m-button type="icon" icon="IconMeriActionHelp" disabled size="large">图标按钮</m-button>
  <m-button type="icon" icon="IconMeriActionHelp" size="large">图标按钮</m-button>
  <m-button type="icon" icon="IconMeriActionHelp" size="medium">图标按钮</m-button>
  <m-button type="icon" icon="IconMeriActionHelp" size="small">图标按钮</m-button>
  <br />
  <br />
  <m-button type="icon" icon-bg icon="IconMeriActionHelp" :icon-size="30" disabled size="large">图标按钮</m-button>
  <m-button type="icon" icon-bg icon="IconMeriActionHelp" size="large">图标按钮</m-button>
  <m-button type="icon" icon-bg icon="IconMeriActionHelp" size="medium">图标按钮</m-button>
  <m-button type="icon" icon-bg icon="IconMeriActionHelp" size="small">图标按钮</m-button>
  <br />
  <br />
  <m-button type="text" disabled size="large">
    <template #icon>
      <IconMeriActionAdd style="margin-right: 4px"  :size="16" :color="'#1B2129'" :hoverColor="'#1B2129'" ></IconMeriActionAdd>
    </template>
    图标按钮
  </m-button>
  <m-button type="text" size="large">
    <template #icon>
      <IconMeriActionAdd style="margin-right: 4px"  :size="16" :color="'#1B2129'" :hoverColor="'#1B2129'" ></IconMeriActionAdd>
    </template>
    图标按钮
  </m-button>
  <m-button type="text" size="medium">
    <template #icon>
      <IconMeriActionAdd style="margin-right: 4px"  :size="16" :color="'#1B2129'" :hoverColor="'#1B2129'" ></IconMeriActionAdd>
    </template>
    图标按钮
  </m-button>
  <m-button type="text" size="small">
    图标按钮
    <template #icon>
      <IconMeriActionAdd style="margin-right: 4px"  :size="16" :color="'#1B2129'" :hoverColor="'#1B2129'" ></IconMeriActionAdd>
    </template>
  </m-button>
</template>
<script lang="ts">
  import { defineComponent, ref } from "vue";
  import { IconMeriActionAdd  } from 'meri-icon'
  import "meri-icon/lib/style.css"
  export default defineComponent({
    components:{IconMeriActionAdd },
    setup() {
    },
  });
</script>
