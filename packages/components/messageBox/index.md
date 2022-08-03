---
index: 0
text: MessageBox 消息弹出框
sidebarDepth: 2
componentIndex: 2
---

### 基础用法

> **TIP**
>
> 
>
> 从设计上来说，`MessageBox` 的作用是美化系统自带的 `alert`、`confirm` ，因此适合展示较为简单的内容。 如果需要弹出较为复杂的内容，请使用 [Modal](/meri-plus/packages/components/modal/)。

<demo src="./test/default.vue" langue="vue"  title="基础方法" desc="可以通过trigger来设置触发方式，默认hover。"></demo>

### Attributes

| 名称        | 类型    | 可选值 | 默认值  | 说明                   |
| ----------- | ------- | ------ | ------- | ---------------------- |
| title       | string  | ''     | ''      | 消息内容               |
| showClose   | boolean | --     | false   | 是否显示关闭按钮       |
| duration    | number  | --     | 2000    | 时长                   |
| className   | string  | --     | ''      | 自定义类名             |
| shadowClick | boolean | --     | false   | 点击蒙层是否关闭弹窗   |
| button      | string  | --     | default | 显示按钮、按钮显示名称 |



### Events

| 名称        | 参数     | 说明             |
| :---------- | :------- | :--------------- |
| buttonClick | function | 点击按钮时的回调 |