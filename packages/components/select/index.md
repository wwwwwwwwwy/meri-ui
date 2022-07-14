---
index: 0
text: 选择器  Select
sidebarDepth: 2
---

# 选择器 Select

当选项较多时，使用下拉菜单展示并选择内容。

## 基础用法

适用广泛的基础单选 v-model 的值为当前被选中的 m-option 的 value 属性值

<ClientOnly>
  <demo src="./test/select.vue" langue="vue"  title="默认下拉" desc="默认下拉">
  </demo>
</ClientOnly>

## API

### Attributes

| 名称 | 类型   | 可选值                                  | 默认值  | 说明     |
| :--- | :----- | :-------------------------------------- | :------ | :------- |
| size | String | large / medium / small                  | medium  | 按钮大小 |
| type | String | default / primary / error / link / text | default | 按钮类型 |

### Events

| 名称    | 参数       | 说明         |
| :------ | :--------- | :----------- |
| onClick | (e: Event) | 按钮点击回调 |
