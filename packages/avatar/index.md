---
index: 0
text: 头像 Avatar
sidebarDepth: 2
---

# 头像 Avatar

头像可以用来代表人物或对象， 支持三种类型：图标、图片和字符

## 演示

### 大小和圆角

<demo>
<template #source>
  <m-avatar  size="small" src="/avatar-default.png"></m-avatar>
  <m-avatar  size="medium" src="/avatar-default.png"></m-avatar>
  <m-avatar  size="large" src="/avatar-default.png"></m-avatar>
  <m-avatar  :size="56" src="/avatar-default.png"></m-avatar>
  <m-avatar  radius="2px" size="small" src="/avatar-default.png"></m-avatar>
  <m-avatar  radius="4px" size="medium" src="/avatar-default.png"></m-avatar>
  <m-avatar  radius="10%" size="large" src="/avatar-default.png"></m-avatar>
  <m-avatar  radius="15%" :size="56" src="/avatar-default.png"></m-avatar>
</template>

通过 `size` 等于small、medium、large、或者自定义number来设置头像大小，通过 `radius` 设置为px或者%自定义圆角
  

```vue
 <template>
    <m-avatar  size="small" src="/avatar-default.png"></m-avatar>
    <m-avatar  size="medium" src="/avatar-default.png"></m-avatar>
    <m-avatar  size="large" src="/avatar-default.png"></m-avatar>
    <m-avatar  :size="48" src="/avatar-default.png"></m-avatar>
    <m-avatar  radius="0" size="small" src="/avatar-default.png"></m-avatar>
    <m-avatar  radius="4px" size="medium" src="/avatar-default.png"></m-avatar>
    <m-avatar  radius="10%" size="large" src="/avatar-default.png"></m-avatar>
    <m-avatar  radius="20px" :size="48" src="/avatar-default.png"></m-avatar>
</template>
 ```

</demo>

### 展示文字和图标

<demo>
<template #source>
  <m-avatar color="#fff" bgColor="#0091ff">挺</m-avatar>
  <m-avatar color="#fff" bgColor="#00add4" fontSize="16">能</m-avatar>
  <m-avatar color="#fff" bgColor="#00d6b9" fontSize="18">活</m-avatar>
</template>

 可以通过默认的插槽展示任何自定义内容，如果是文本，可以通过 `color` 控制颜色， `bgColor` 控制背景色， `fontSize` 控制字体大小。
  

```vue
<template #source>
  <m-avatar color="#fff" bgColor="#0091ff">挺</m-avatar>
  <m-avatar color="#fff" bgColor="#00add4" fontSize="16">能</m-avatar>
  <m-avatar color="#fff" bgColor="#00d6b9" fontSize="18">活</m-avatar>
</template>
  ```

</demo>

## API

### Attributes

| 名称 | 类型 | 可选值                 | 默认值   | 说明 |
| :--- | :--- | :-------------------- | :----- | :----- |
| color | String   | 颜色名 / RGB / 十六进制 / hsl |  #8d9399    |文本头像的颜色|
| bgColor | String   | 颜色名 / RGB / 十六进制 / hsl |  #eff0f1    |文本头像的背景色|
| fontSize | Number   |  |  14    |文本头像的大小|
| radius | String   |  |  100%    |圆角大小|
| src | String   |  |  undefined    |图片头像的资源地址	|
| size | String   | small / medium / large |  undefined    |图片头像的大小	|
| fit | String   | fill / contain / cover / none / scale-down  |  fill    |头像的图片在容器内的的适应类型	|

### Events

| 名称	 | 参数 |           说明       |
| :--- | :--- | :-------------------- | 
|onError|(e: Event)|图片类头像加载失败的回调|

### Slot

| 名称	 |     说明           |
| :--- | :-------------------- | 
|default|头像内填充的内容|
