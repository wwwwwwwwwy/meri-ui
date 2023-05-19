---
index: 0
text: 单选框组 RadioGroup
componentIndex: 1
sidebarDepth: 2
---

# RadioGroup 单选框集合

### 示例

<demo src="./test/base.vue" langue="vue"  title="状态演示" desc="通过RadioGroup 组件管理的Radio 必须指定对应得lable，RadioGroup 需要根据Radio的label 值进行对比">
</demo>

### 开启取消选中

<demo src="./test/cancel.vue" langue="vue"  title="状态演示" desc="通过RadioGroup 组件管理的Radio 必须指定对应得lable，RadioGroup 需要根据Radio的label 值进行对比">
</demo>

## API

### Attributes

| 名称       | 类型             | 可选值        | 默认值   | 说明             |
| ---------- | ---------------- | ------------- | -------- | ---------------- |
| modelValue | String \| Number | String/Number | undefind | 选中属性         |
| cancel     | Boolean          | Boolean       | false    | 是否可以取消选中 |

### Events

| 名称              | 参数                               | 说明             |
| :---------------- | :--------------------------------- | :--------------- |
| change            | (selected:String \| Number )=>void | 单选框改变的回调 |
| update:modelValue | (selected:String \| Number )=>void | 单选框改变的回调 |
