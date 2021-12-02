---
index: 0
text: 面包屑 Breadcrumb
sidebarDepth: 2
---

# 面包屑Breadcrumb

## 演示

### 基础用法

在 `m-breadcrumb` 中使用 `m-breadcrumb-item` 标签表示从首页开始的每一级。 该组件接受一个 `String` 类型的参数 `separator`来作为分隔符。 默认值为图标 >

<demo>
<template #source>
  <m-breadcrumb>
    <m-breadcrumb-item to='/'>首页</m-breadcrumb-item>
    <m-breadcrumb-item to='/'>报警管理</m-breadcrumb-item>
    <m-breadcrumb-item>报警详情</m-breadcrumb-item>
  </m-breadcrumb>
</template>


```vue
<template>
  <m-breadcrumb>
    <m-breadcrumb-item to='/'>首页</m-breadcrumb-item>
    <m-breadcrumb-item to='/'>报警管理</m-breadcrumb-item>
    <m-breadcrumb-item>报警详情</m-breadcrumb-item>
  </m-breadcrumb>
</template>
```
</demo>

### 自定义分隔符

<demo>
<template #source>
 <m-breadcrumb separator='/'>
       <m-breadcrumb-item to='/'>首页</m-breadcrumb-item>
       <m-breadcrumb-item to='/'>报警管理</m-breadcrumb-item>
       <m-breadcrumb-item>报警详情</m-breadcrumb-item>
   </m-breadcrumb>
</template>

```vue
<template>
   <m-breadcrumb separator='/'>
       <m-breadcrumb-item to='/'>首页</m-breadcrumb-item>
       <m-breadcrumb-item to='/'>报警管理</m-breadcrumb-item>
       <m-breadcrumb-item>报警详情</m-breadcrumb-item>
   </m-breadcrumb>
 </template>
```
</demo>

## API

### Attributes

| 名称     | 类型   | 可选值                                     | 默认值    | 说明                           |
| :------- | :----- | :----------------------------------------- | :-------- | :----------------------------- |
| separator     | String                      | medium    |                       |分隔符


