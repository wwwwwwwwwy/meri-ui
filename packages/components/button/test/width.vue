<!--
 * @Author: qiaoyingchun yilia_qiaoyingchun@163.com
 * @Date: 2023-03-10 17:24:52
 * @LastEditors: qiaoyingchun yilia_qiaoyingchun@163.com
 * @LastEditTime: 2023-03-31 19:15:26
 * @FilePath: \meri-ui\packages\components\button\test\width.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <m-button type="primary" size="medium" width="200">主主要按钮主要按钮主要按钮主要按钮主要按钮主要按钮主要按钮主要按钮要按钮</m-button>

  <m-button type="text"  width="200" size="medium">文字按钮文字按钮文字按钮文字按钮文字按钮文字按钮文字按钮</m-button>

  <m-button type="link" size="medium"  width="200" >链接按钮链接按钮链接按钮链接按钮链接按钮链接按钮</m-button>
  <br />
  <br />
  <m-button type="text" size="large"  width="200">
    <template #icon>
      <IconMeriActionAdd style="margin-right: 4px"  :size="16" :color="'#1B2129'" :hoverColor="'#1B2129'" ></IconMeriActionAdd>
    </template>
    图标主要按钮图标主要按钮图标主要按钮图标主要按钮图标主要按钮
  </m-button>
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
