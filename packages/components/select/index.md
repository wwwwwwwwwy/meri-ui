---
index: 0
text: 下拉框 Select
sidebarDepth: 2
---

# 按钮 Select

常用的操作按钮

## 演示

### Type 类型

<demo>
<template #source>
  <m-select type="primary">primary</m-select>
  <m-select type="error" >error</m-select>
  <m-select type="default" >default</m-select>
  <m-select type="primary" disabled >disabled</m-select>
  <m-select type="link" >link</m-select>
  <m-select type="text" >text</m-select>
</template>

通过 `type` 等于primary、error、default、或者disabled 来控制按钮的状态。
  

```vue
 <template>
  <m-select type="primary">primary</m-select>
  <m-select type="error" >error</m-select>
  <m-select type="default" >default</m-select>
  <m-select type="primary" disabled >disabled</m-select>
  <m-select type="link" >link</m-select>
  <m-select type="text" >text</m-select>
</template>
 ```

</demo>

### Size 尺寸

<demo>
<template #source>
  <m-select type="primary" size="large">large</m-select>
  <m-select type="primary" size="medium">medium</m-select>
  <m-select type="primary" size="small">small</m-select>
</template>

通过 `size` 等于large、medium、small、来控制按钮的状态。
  

```vue
 <template>
  <m-select type="primary" size="large">large</m-select>
  <m-select type="primary" size="medium">medium</m-select>
  <m-select type="primary" size="small">small</m-select>
</template>
 ```

</demo>

### Icon 图标

<demo>
<template #source>
  <m-select type="primary">
    <m-icon type="iconbianji2"></m-icon>
  </m-select>
  <m-select type="primary">
    编辑
    <m-icon type="iconbianji2"></m-icon>
  </m-select>
   <m-select>
    <m-icon type="iconbianji2"></m-icon>
    编辑
  </m-select>
   <m-select type="error">
    编
    <m-icon type="iconbianji2"></m-icon>
    辑
  </m-select>
   <m-select type="link">
    <m-icon type="iconbianji2"></m-icon>
  </m-select>
     <m-select type="text">
    <m-icon type="iconbianji2"></m-icon>
  </m-select>
  <m-select icon="true" type="primary">
    <m-icon type="iconbianji2"></m-icon>
  </m-select>
    <m-select icon="true">
    <m-icon type="iconbianji2"></m-icon>
  </m-select>
</template>

通过 `icon` 来改变按钮的形状，内部图标的样式采用的插槽的方式传入（为了更加灵活）。
  

```vue
 <template>
 <m-select type="primary">
    <m-icon type="iconbianji2"></m-icon>
  </m-select>
  <m-select type="primary">
    编辑
    <m-icon type="iconbianji2"></m-icon>
  </m-select>
   <m-select>
    <m-icon type="iconbianji2"></m-icon>
    编辑
  </m-select>
   <m-select type="error">
    编
    <m-icon type="iconbianji2"></m-icon>
    辑
  </m-select>
   <m-select type="link">
    <m-icon type="iconbianji2"></m-icon>
  </m-select>
     <m-select type="text">
    <m-icon type="iconbianji2"></m-icon>
  </m-select>
  <m-select icon="true" type="primary">
    <m-icon type="iconbianji2"></m-icon>
  </m-select>
    <m-select icon="true">
    <m-icon type="iconbianji2"></m-icon>
  </m-select>
</template>
 ```

</demo>



## API

### Attributes

| 名称     | 类型   | 可选值                                     | 默认值    | 说明                           |
| :------- | :----- | :----------------------------------------- | :-------- | :----------------------------- |
| size     | String | large / medium / small                     | medium    | 按钮大小                       |
| type     | String | default / primary / error / link /  text   | default   | 按钮类型                       |

### Events

| 名称    | 参数       | 说明                     |
| :------ | :--------- | :----------------------- |
| onClick | (e: Event) | 按钮点击回调 |
