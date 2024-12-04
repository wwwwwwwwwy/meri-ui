<!--
 * @Author: qiaoyingchun yilia_qiaoyingchun@163.com
 * @Date: 2022-07-26 10:53:09
 * @LastEditors: qiaoyingchun yilia_qiaoyingchun@163.com
 * @LastEditTime: 2024-12-04 15:22:22
 * @FilePath: \meri-ui\packages\components\button\test\loading.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div>
    <m-button type="primary" size="medium">主要按钮</m-button>
    <m-button type="primary" size="medium" loading>主要按钮</m-button>
  </div>
  <m-button type="primary" size="medium" loading>主要按钮</m-button>
  <m-button type="primary" size="medium" width="200" loading>主要按钮</m-button>
  <m-button type="default" size="medium" loading>默认按钮</m-button>
  <m-button type="icon" icon-bg icon="IconMeriActionAdd" size="medium" loading>图标按钮</m-button>
  <m-button type="link" size="medium" loading>图标按钮</m-button>
  <br />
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
