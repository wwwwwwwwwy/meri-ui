---
index: 0
text: 复选框组 CheckboxGroup
componentIndex: 1
sidebarDepth: 2
---

# CheckboxGroup 复选框集合

### 示例

<demo src="./test/base.vue" langue="vue"  title="状态演示" desc="通过CheckboxGroup 组件管理的CheckBox 必须指定对应得lable，CheckboxGroup 需要根据checkbox的label 值进行对比">
</demo>

## API

### Attributes

| 名称       | 类型                 | 可选值        | 默认值 | 说明         |
| ---------- | -------------------- | ------------- | ------ | ------------ |
| modelValue | [String \| Number][] | String/Number | []     | 选中状态数组 |

### Events

| 名称              | 参数                                   | 说明             |
| :---------------- | :------------------------------------- | :--------------- |
| change            | (selected:[String \| Number][] )=>void | 复选框改变的回调 |
| update:modelValue | (selected:[String \| Number][] )=>void | 复选框改变的回调 |
