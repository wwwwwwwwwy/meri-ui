<template>
  <m-button type="primary">主要按钮</m-button>
  <m-button type="default">默认按钮</m-button>
  <m-button type="primary" :disabled="false">置灰按钮1</m-button>
  <m-button type="primary" :loading="true">主要按钮</m-button>
  <m-button type="error">删除按钮</m-button>
  <m-button type="text">
    <m-icon type="IconDownload"></m-icon>图标文字按钮
  </m-button>
  <m-button type="link">文字按钮</m-button>
  <m-button type="text"> <m-icon type="IconEdit"></m-icon></m-button>
  <m-button type="text">
    <m-icon type="IconDelete"></m-icon>
  </m-button>
</template>