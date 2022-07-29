---
index: 0
text: 气泡卡片 Popover
componentIndex: 4
sidebarDepth: 2
---

# 气泡卡片 Popover

## 演示

### 基础用法

> `trigger` 属性被用来决定 popover 的触发方式，支持的触发方式： `hover`、`click`，如果你想手动控制需要设置 `isOpen` 并且设置 `trigger="manually"`

<demo src="./test/default.vue" langue="vue"  title="触发演示" desc="可以通过trigger来设置触发方式，默认hover。"></demo>



### 自定义内容

> 通过`content`可以设置`popover`中的内容
>
> 用具名slot `content`，代替 `tooltip` 中的 `content` 属性



### 响应区域

> 在这里我们提供 9 种不同方向的展示方式，可以通过以下完整示例来理解，选择你要的效果。
>
> 使用 `content` 属性来决定 `hover` 时的提示信息。 由 `placement` 属性决定展示效果： `placement`属性值为：`[方向]-[对齐位置]`；四个方向：`top`、`left`、`right`、`bottom`；三种对齐位置：`start`, `end`，默认为空。 如 `placement="left-end"`，则提示信息出现在目标元素的左侧，且提示信息的底部与目标元素的底部对齐。



## API

