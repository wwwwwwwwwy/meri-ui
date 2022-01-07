---
index: 0
text: 下拉菜单Dropdown
sidebarDepth: 2
---

# Dropdown

### Type 类型

<demo src="./test/type.vue" langue="vue"  title="类型演示" desc=" 可以通过type来设置按钮的类型">
</demo>


### size 尺寸

<demo src="./test/size.vue" langue="vue"  title="尺寸" desc=" 可以通过size来设置按钮的类型">
</demo>

### disabled 禁用

<demo src="./test/disabled.vue" langue="vue"  title="disabled" desc=" 可以通过disabled来设置按钮的激活状态">
</demo>

### splitButton 分割线

<demo src="./test/splitButton.vue" langue="vue"  title="分割线" desc=" 可以通过splitButton来设置按钮的分割线，分割线使用的过程中 click 和 hover 的触发区域由整个按钮变更为右侧图标">
</demo>

### 下拉数据传递 items

<demo src="./test/items.vue" langue="vue"  title="下拉数据" desc=" 可以通过splitButton来设置按钮的分割线，分割线使用的过程中 click 和 hover 的触发区域由整个按钮变更为右侧图标">
</demo>

### 自定义下拉内容 slot

<demo src="./test/slot.vue" langue="vue"  title="slot" desc=" 插槽来自定义下拉的内容，插槽的优先级高于items">
</demo>

### 自定义下拉框的宽高

<demo src="./test/width.vue" langue="vue"  title="自定义宽高" desc="根据属性自定义宽高">
</demo>

### EventType 触发的事件

<demo src="./test/event.vue" langue="vue"  title="类型演示" desc="根据属性自定义触发事件">
</demo>


### Open 外部控制弹窗状态

<demo src="./test/open.vue" langue="vue"  title="类型演示" desc="根据属性控制弹窗的状态，组件内部触发时会通过回调事件修改属性">
</demo>


### Attributes

| 名称        | 类型    | 可选值                                                                          | 默认值     | 说明                 |
| :---------- | :------ | :------------------------------------------------------------------------------ | :--------- | :------------------- |
| type        | String  | default / primary / link/text                                                   | default    | 菜单的状态           |
| size        | String  | large / medium / small                                                          | medium     | 尺寸                 |
| disabled    | Boolean | true/ false                                                                     | false      | 是否禁用             |
| splitButton | Boolean | true/ false                                                                     | false      | 是否是分割按钮       |
| items       | Any[]   | Item[]                                                                          | default    | 下拉菜单数组         |
| eventType   | String  | click/ hover                                                                    | hover      | 触发下拉的方式       |
| open        | Boolean | true/ false                                                                     | default    | 外部控制展开收齐菜单 |
| width       | Number  | Number                                                                          | 200        | 弹窗的宽度           |
| height      | Number  | Number                                                                          | 100        | 弹窗的高度           |
| flow        | String  | leftTop/leftBottom/rightTop/rightBottom/topLeft/topRight/bottomLeft/bottomRight | bottomLeft | 弹窗弹出的方向       |

### Events

| 名称        | 参数              | 说明               |
| :---------- | :---------------- | :----------------- |
| click       | (e: Event)        | 按钮点击回调       |
| itemClick   | (s:Item,e: Event) | 点击下拉时的回调   |
| update:open | (show:Boolean)    | 展开收齐下拉的回调 |
