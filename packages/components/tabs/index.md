---
index: 0
text: 页签 Tabs
componentIndex: 3
sidebarDepth: 2
---

# 页签 Tabs

### line 状态, renderSlot

<demo src="./test/line.vue" langue="vue"  title="Demo演示" desc="type为line状态下显示">
</demo>

### segment 状态

<demo src="./test/segment.vue" langue="vue"  title="Demo演示" desc="type为segment状态下显示">

</demo>

### border 状态

<demo src="./test/border.vue" langue="vue"  title="Demo演示" desc="type为border状态下显示">

</demo>

### 前置标签

<demo src="./test/preIcon.vue" langue="vue"  title="Demo演示" desc="自定义前置标签">

</demo>

## API

### Attributes

| 名称                  | 类型   | 可选值                                                                                                | 默认值 | 说明                                             |
| :-------------------- | :----- | :---------------------------------------------------------------------------------------------------- | :----- | :----------------------------------------------- |
| model-value / v-model | String | -                                                                                                     | -      | 选中的对象 ID                                    |
| data                  | [ ]    | -                                                                                                     | [ ]    | 选项集合 详细解释如下                            |
| type                  | string | `line` - `segment` - `border`                                                                         | line   | 类型                                             |
| backgroundColor       | string | CSS ColorValue                                                                                        | ''     | 背景颜色                                         |
| size                  | string | `large` - `medium` - `small`                                                                          | medium | tabs 大小，line 模式下只有`large` - `medium`可选 |
| scrollPosition        | string | `start` - `end`                                                                                       | start  | Tab 较多的时候，选中滑块滚动最终停留的位置       |
| item-width            | string | -                                                                                                     | -      | 每一个 tabs-item 的 width 设置                   |
| renderSlot            | object | ` {component:component,html:string,style:object}`                                                     | -      | item 中的插槽渲染                                |
| renderPreSlot         | object | ` {component:component,html:string,style:object,iconName: string,iconSize: number,iconColor: string}` | -      | item 中的前置插槽渲染                            |

### Events

| 名称   | 类型                                 | 可选值 | 默认值 | 说明         |
| :----- | :----------------------------------- | :----- | :----- | :----------- |
| change | function(item: object, event: Event) | -      | -      | 点击回调事件 |

### Tabs 方法

| 名称        | 类型 | 说明          |
| :---------- | :--- | :------------ |
| setBarStyle | -    | 计算 tab 宽度 |

```javascript
// 单个对象
export type Item = {
    id: string;
    name: string;
    class: string; // 单个的tab的class
    disabled: boolean; // 是否禁用
    slotName: string; // 插槽渲染
    renderSlot?: {  // 渲染插槽
        component: h(MLogo, {count: 10}), // 组件   注意 component和html同时存在时，优先使用component
        html: `<div>(<span style="color: red">23</span>/100)</div>`, // html
        style: {    // renderSlot div容器样式
            color: 'red'
        }
    };
}
```
