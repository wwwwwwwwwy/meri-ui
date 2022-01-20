---
index: 0
text: Input 输入框
sidebarDepth: 2
---

# Input 基础组件

<demo src="./test/input.vue" langue="vue"  title="类型演示" desc="基础input组件，支持所有的原生属性">
</demo>

# 提示

<demo src="./test/placeholder.vue" langue="vue"  title="提示" desc="基础input组件，支持所有的原生属性">
</demo>
# 图标

<demo src="./test/icon.vue" langue="vue"  title="图标演示" desc="采用插槽的方式传入图标，为了外部更好获取icon的事件和样式的处理">
</demo>

# 前缀

<demo src="./test/text.vue" langue="vue"  title="前后缀演示" desc="采用插槽的方式传入文字，为了外部更好处理前后缀的样式">
</demo>

# 下拉菜单

<demo src="./test/drop.vue" langue="vue"  title="图标演示" desc="采用插槽的方式传入下拉选项，直接从插槽中的下拉菜单中接收事件">
</demo>

# 报错提示文案

<demo src="./test/message.vue" langue="vue"  title="图标演示" desc="当错误提示信息不为空值时展示错误信息，为空时不展示">
</demo>

# 多行输入框

<demo src="./test/textarea.vue" langue="vue"  title="图标演示" desc="支持原生的多行文本框输入属性">
</demo>

## API

### Attributes

| 名称                    | 类型               | 可选值         | 默认值 | 说明            |
| :---------------------- | :----------------- | :------------- | :----- | :-------------- |
| model-value / v-model   | number / undefined | —              | —      | 选中项绑定值    |
| type                    | string             | input/textarea | input  | 输入框的类型    |
| placeholder             | string             | input/textarea | input  | 输入框提示文字  |
| errorText               | string             | —              | null   | 错误信息提示    |
| 支持所有原生的Input属性 |                    | —              | -      | 原生的Input属性 |
| prefixIcon              | slot               |                |        | 前图标          |
| suffixIcon              | slot               |                |        | 后图标          |
| prefix                  | slot               |                |        | 前缀文字        |
| suffix                  | slot               |                |        | 后缀文字        |
| dropdown                | slot               |                |        | 下拉插槽        |

### Events

| 名称                    | 参数           | 说明                        |
| :---------------------- | :------------- | :-------------------------- |
| change                  | (currentValue) | 绑定值被改变时触发          |
| blur                    | (event: Event) | 在组件 Input 失去焦点时触发 |
| focus                   | (event: Event) | 在组件 Input 获得焦点时触发 |
| 支持所有原生的Input事件 | (event: Event) | —                           | - | 支持所有原生的Input事件 |
