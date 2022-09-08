---
index: 0
text: 侧弹窗 Drawer
sidebarDepth: 2
componentIndex: 2
---

### EventType 触发的事件

<demo src="./test/drawer.vue" langue="vue"  title="类型演示" desc="根据调用不同的方法实现的，样式待优化">
</demo>



### Attributes

| 名称 | 类型 | 可选值 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| show | boolean | false/true | false | 是否显示，类型：boolean |
| width | string | -- | 240px | 可传入百分比/具体宽度 |
| shadow | boolean | -- | false | 是否显示蒙层 |
| shadowClick | boolean | -- | false | 点击蒙层是否关闭弹窗 |
| footNotFixed | boolean | -- | false | 底部是否固定 |

### Events

| 名称	 | 参数 |           说明       |
| :--- | :--- | :-------------------- | 
|close|(event: Event)|关闭组件时触发的回调|


### Slot
| 名称                    | 说明                         |
| :---------------------- | :----------------- | 
| title                  | 头部内容            |
| content                  | 内容            |
| handle                  | 底部内容            |
 
