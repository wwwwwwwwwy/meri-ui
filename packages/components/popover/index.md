---
index: 0
text: 气泡卡片 Popover
componentIndex: 4
sidebarDepth: 2
---

# 气泡卡片 Popover

## 演示

### 基础用法

 `trigger` 属性被用来决定 popover 的触发方式，支持的触发方式： `hover`、`click`，如果你想手动控制需要设置 `isOpen` 并且设置 `trigger="manually"`

<demo src="./test/default.vue" langue="vue"  title="触发演示" desc="可以通过trigger来设置触发方式，默认hover。"></demo>

### 主题

通过设置 `effect` 来修改主题，默认值为 `light`，`DarkTransparent` 取消了小箭头的展示

<demo src="./test/theme.vue" langue="vue"  title="主题" desc="显示和隐藏的事件"></demo>

### 自定义内容

 通过`content`可以设置`popover`中的内容

 用具名slot `content`，代替 `tooltip` 中的 `content` 属性

<demo src="./test/slot.vue" langue="vue"  title="插槽" desc="用具名slot content，代替 tooltip 中的 content 属性"></demo>

### 延时触发

仅需要在 `trigger` 为 `hover` 的时候，鼠标移入的时长超过 `mouse-enter-delay` 毫秒之后才会触发，以防止用户无意划过导致的闪现，默认值是 `150` 毫秒；鼠标移出之后，再经过`mouse-leave-delay` 毫秒后，`Popover` 组件才会隐藏，默认值是 `100` 毫秒。

<demo src="./test/delay.vue" langue="vue"  title="delay" desc="延时触发"></demo>

### 响应区域

 在这里我们提供 9 种不同方向的展示方式，可以通过以下完整示例来理解，选择你要的效果。

 使用 `content` 属性来决定 `hover` 时的提示信息。 由 `placement` 属性决定展示效果： `placement`属性值为：`[方向]-[对齐位置]`；四个方向：`top`、`left`、`right`、`bottom`；三种对齐位置：`start`, `end`，默认为空。 如 `placement="left-end"`，则提示信息出现在目标元素的左侧，且提示信息的底部与目标元素的底部对齐。

<demo src="./test/placement.vue" langue="vue"  title="placement" desc="响应区域"></demo>

### 事件

<demo src="./test/methods.vue" langue="vue"  title="事件" desc="显示和隐藏的事件"></demo>
## API

