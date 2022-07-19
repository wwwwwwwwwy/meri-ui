---
index: 0
text: 选择器  Select
sidebarDepth: 2
---

# 选择器 Select

当选项较多时，使用下拉菜单展示并选择内容。

## 基础用法

<demo src="./test/select.vue" langue="vue"  title="单选下拉" desc="适用广泛的基础单选 v-model 的值为当前被选中的 item 的 id 属性值, 如果使用template风格则选中值为m-option的value属性">
</demo>

## 多选下拉

<demo src="./test/multiple.vue" langue="vue"  title="多种回显风格" desc="设置multiple属性开启多选模式, 通过mode属性控制回显风格, v-model的值为已选项的id组成的数组, 如果是tempalte风格则为m-option的value组成的数组">
</demo>

## 带分组的选择器

<demo src="./test/group.vue" langue="vue"  title="分组仅支持插槽形式" desc="可以通过m-option-group 组件的label插槽自定义分组标题">
</demo>

## 带确认的选择器

<demo src="./test/confirm.vue" langue="vue"  title="带有确认取消按钮" desc="只有点击确定的时候, 数据才会回显, 点击取消会恢复上一次选择的状态">
</demo>

## 虚拟列表的选择器

<demo src="./test/virtual.vue" langue="vue"  title="开启虚拟列表" desc="通过virtual属性设置是否开启虚拟列表, 建议只有当数据量较大的时候开启虚拟列表,开启虚拟列表, 必须传入options属性">
</demo>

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
