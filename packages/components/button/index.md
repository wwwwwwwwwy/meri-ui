---
index: 0
text: 按钮 Button
sidebarDepth: 2
---

# 按钮 Button

常用的操作按钮

## 演示

### Type 类型

<demo>
<template #source>
  <m-button type="primary">主要按钮</m-button>
  <m-button type="default" >默认按钮</m-button>
  <m-button type="primary" disabled >置灰按钮</m-button>
  <m-button type="error" >删除按钮</m-button>
  <m-button type="text" >
    <m-icon type="iconxiazai"></m-icon>
    图标文字按钮
  </m-button>
  <m-button type="link">文字按钮</m-button>
  <m-button type="text" >
    <m-icon type="iconbianji"></m-icon></m-button>
  <m-button type="text" >
      <m-icon type="iconshanchu"></m-icon>
  </m-button>
</template>

通过 `type` 等于primary、error、default、或者disabled 来控制按钮的状态。
  

```vue
 <template>
  <m-button type="primary">primary</m-button>
  <m-button type="error" >error</m-button>
  <m-button type="default" >default</m-button>
  <m-button type="primary" disabled >disabled</m-button>
  <m-button type="link" >link</m-button>
  <m-button type="text" >text</m-button>
</template>
 ```

</demo>

### Size 尺寸

<demo>
<template #source>
  <m-button type="primary" size="large">large</m-button>
  <m-button type="primary" size="medium">medium</m-button>
  <m-button type="primary" size="small">small</m-button>
</template>

通过 `size` 等于large、medium、small、来控制按钮的状态。
  

```vue
 <template>
  <m-button type="primary" size="large">large</m-button>
  <m-button type="primary" size="medium">medium</m-button>
  <m-button type="primary" size="small">small</m-button>
</template>
 ```

</demo>

### Icon 图标

<demo>
<template #source>
  <m-button type="primary">
    <m-icon type="iconbianji2"></m-icon>
  </m-button>
  <m-button type="primary">
    编辑
    <m-icon type="iconbianji2"></m-icon>
  </m-button>
   <m-button>
    <m-icon type="iconbianji2"></m-icon>
    编辑
  </m-button>
   <m-button type="error">
    编
    <m-icon type="iconbianji2"></m-icon>
    辑
  </m-button>
   <m-button type="link">
    <m-icon type="iconbianji2"></m-icon>
  </m-button>
     <m-button type="text">
    <m-icon type="iconbianji2"></m-icon>
  </m-button>
  <m-button icon="true" type="primary">
    <m-icon type="iconbianji2"></m-icon>
  </m-button>
    <m-button icon="true">
    <m-icon type="iconbianji2"></m-icon>
  </m-button>
</template>

通过 `icon` 来改变按钮的形状，内部图标的样式采用的插槽的方式传入（为了更加灵活）。
  

```vue
 <template>
 <m-button type="primary">
    <m-icon type="iconbianji2"></m-icon>
  </m-button>
  <m-button type="primary">
    编辑
    <m-icon type="iconbianji2"></m-icon>
  </m-button>
   <m-button>
    <m-icon type="iconbianji2"></m-icon>
    编辑
  </m-button>
   <m-button type="error">
    编
    <m-icon type="iconbianji2"></m-icon>
    辑
  </m-button>
   <m-button type="link">
    <m-icon type="iconbianji2"></m-icon>
  </m-button>
     <m-button type="text">
    <m-icon type="iconbianji2"></m-icon>
  </m-button>
  <m-button icon="true" type="primary">
    <m-icon type="iconbianji2"></m-icon>
  </m-button>
    <m-button icon="true">
    <m-icon type="iconbianji2"></m-icon>
  </m-button>
</template>
 ```

</demo>



## API

### Attributes

| 名称 | 类型   | 可选值                                   | 默认值  | 说明     |
| :--- | :----- | :--------------------------------------- | :------ | :------- |
| size | String | large / medium / small                   | medium  | 按钮大小 |
| type | String | default / primary / error / link /  text | default | 按钮类型 |

### Events

| 名称    | 参数       | 说明         |
| :------ | :--------- | :----------- |
| onClick | (e: Event) | 按钮点击回调 |
