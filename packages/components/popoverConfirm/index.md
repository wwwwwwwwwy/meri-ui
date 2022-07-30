---
index: 0
text: 气泡确认框 PopConfirm
componentIndex: 4
sidebarDepth: 2
---

# 气泡卡片 Popover

## 演示

### 基础用法

 `Popconfirm` 的属性与 `Popover` 很类似， 因此对于重复属性，请参考 `Popover` 的文档，在此文档中不做详尽解释。

<demo src="./test/default.vue" langue="vue"  title="基础用法" desc="基础用法演示"></demo>

## API

### Popover Props

| **名称**          | **类型**                  | **可选值**                                                   | **默认值** | **说明**                                                     |
| ----------------- | ------------------------- | ------------------------------------------------------------ | ---------- | ------------------------------------------------------------ |
| content           | string                    | -                                                            | -          | 弹出框的显示内容                                             |
| is-open           | boolean                   | true \| false                                                | `false`    | 手动控制弹出状态                                             |
| trigger           | string                    | click \| hover \| manually                                   | `hover `   | 弹框触发方式                                                 |
| placement         | string                    | 'top'   \| 'right'   \| 'bottom'   \| 'left'   \| 'top-start'   \| 'top-end'   \| 'right-start'   \| 'right-end'   \| 'bottom-start'   \| 'bottom-end'   \| 'left-start'   \| 'left-end' | `bottom`   | 控制弹框出现的方向                                           |
| offset            | number                    | -                                                            | `8`        | 指定相对触发元素的偏移距离                                   |
| show-animation    | boolean                   | true \| false                                                | `true `    | 是否显示动画                                                 |
| mouse-enter-delay | number                    | -                                                            | `150`      | 仅在 `trigger` 为 `hover` 的时候，设置鼠标移入后延时多久才显示 `Popover`，单位是 `ms` |
| mouse-leave-delay | number                    | -                                                            | `100`      | 仅在 `trigger` 为 `hover` 的时候，设置鼠标移出后延时多久才隐藏 `popover`，单位是 `ms` |
| disabled          | string                    | -                                                            | -          | `Popover` 是否可用                                           |
| popover-class     | string \| array \| object | -                                                            | -          | 为 `Popover` 添加自定义类名                                  |

### Popover 插槽

| 名称名  | 说明                        |
| :------ | :-------------------------- |
| default | 触发 Popover 显示的元素内容 |
| content | 自定义弹出内容              |

### Popover 事件

| 名称名 | 类型 | 说明                   |
| :----- | :--- | :--------------------- |
| show   | -    | Popover 显示后触发事件 |
| hide   | -    | Popover 隐藏后触发事件 |
