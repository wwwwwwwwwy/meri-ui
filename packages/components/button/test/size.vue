<!--
 * @Author: qiaoyingchun yilia_qiaoyingchun@163.com
 * @Date: 2023-03-10 17:06:53
 * @LastEditors: qiaoyingchun yilia_qiaoyingchun@163.com
 * @LastEditTime: 2025-04-02 18:22:12
 * @FilePath: \meri-ui\packages\components\button\test\size.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <m-button type="primary" size="large">默认按钮</m-button>
  <m-button type="primary" size="medium">默认按钮</m-button>
  <m-button type="primary" size="small">默认按钮</m-button>
  <m-button type="primary" size="small">按钮</m-button>
  <br />
  <m-button size="large">默认按钮</m-button>
  <m-button size="medium">默认按钮</m-button>
  <m-button size="small">默认按钮</m-button>
  <m-button size="small">按钮</m-button>

  <m-button type="text" size="large">
    默认按钮
  </m-button>
  <m-button type="text" size="medium">
    默认按钮
  </m-button>
  <m-button type="text" size="small">
    默认按钮
  </m-button>
  <m-button type="text" size="small">
    按钮
  </m-button>

  <m-button type="link" size="large">默认按钮</m-button>
  <m-button type="link" size="medium">默认按钮</m-button>
  <m-button type="link" size="small">默认按钮</m-button>
  <m-button type="link" size="small">按钮</m-button>

  <m-button type="icon" icon="IconMeriActionHelp" :icon-size="30" disabled size="large">图标按钮</m-button>
  <m-button type="icon" icon="IconMeriActionHelp" size="large">图标按钮</m-button>
  <m-button type="icon" icon="IconMeriActionHelp" size="medium">图标按钮</m-button>
  <m-button type="icon" icon="IconMeriActionHelp" size="small">图标按钮</m-button>
</template>
