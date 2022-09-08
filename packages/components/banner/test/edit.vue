<template>

  <m-banner type="warn" closable='true' message='这是常见的换行插槽这是常见的换行插槽这是常见的换行插槽这是常见的换行插槽这是常见的换行插槽这是常见的换行插槽这是常见的换行插槽' style="margin-bottom:10px" width='550'>
    <template #footer>
      <m-button type="primary" size="small" style="float:right">我是换行按钮</m-button>
    </template>
  </m-banner>
  <m-banner  width='550' type="warn" closable='true' message='这是常见的不换行插槽' style="margin-bottom:10px">
    <template #line>
      <m-button type="primary" size="small" style="text-align:right">不换行按钮</m-button>
    </template>
  </m-banner>
</template>