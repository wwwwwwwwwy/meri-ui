---
index: 0
text: Loading 加载
sidebarDepth: 2
---

# Loading 加载
加载数据时显示动效

<demo src="./test/demo.vue" langue="vue"  title="基本用法" desc="Loading">
</demo>

## API

### Attributes

| 名称                    | 类型                                      | 可选值                           | 默认值    | 说明                               |
|:----------------------|:----------------------------------------|:------------------------------|:-------|:---------------------------------|
| model-value / v-model | String                                  | -                             | -      | 选中的对象ID                          |
| items                 | [ ]                                     | -                             | [ ]    | 选项集合                             |
| type                  | string                                  | `line` - `segment` - `border` | line   | 类型                               |
| size                  | string                                  | `large` - `medium` - `small`  | medium | 大小，line模式下只有`large` - `medium`可选 |
| change                | function(id: string, event: MouseEvent) | -                             | -      | 点击回调事件                           |

### Events

| 名称     | 类型                                      | 可选值 | 默认值 | 说明     |
|:-------|:----------------------------------------|:----|:----|:-------|
| change | function(id: string, event: MouseEvent) | -   | -   | 点击回调事件 |

