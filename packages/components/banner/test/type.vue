<template>
<m-banner type="info" message='这是常见默认的横幅' style="margin-bottom:10px">这是常见默认的横幅</m-banner>
  <m-banner type="error" message='这是错误类型的横幅' style="margin-bottom:10px">这是错误类型的横幅</m-banner>
  <m-banner type="warn" message='这是警告类型的横幅' style="margin-bottom:10px">这是警告类型的横幅</m-banner>
  <m-banner type="warn" closable='true' message='这是常见的换行插槽' style="margin-bottom:10px">
    <template #footer>
      <m-button type="primary" size="large">我是换行按钮</m-button>
    </template>
  </m-banner>
  <m-banner type="warn" closable='true' message='这是常见的不换行插槽' style="margin-bottom:10px">
    <template #line>
      <m-button type="primary" size="small" style="margin:-5px 0 0 8px">不换行按钮</m-button>
    </template>
  </m-banner>
</template>