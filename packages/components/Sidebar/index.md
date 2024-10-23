---
index: 0
text: 自定义侧边栏 Sidebar
componentIndex: 4
sidebarDepth: 2
---

# 侧边栏 Sidebar

### 展开收起按钮常驻

<demo src="./test/resident.vue"  langue="vue" desc="展开收起按钮"  ></demo>

### 拖拽改变宽度

<demo src="./test/changesize.vue"  langue="vue" desc="可拖动改变侧弹窗宽度"></demo>

# API

### Attributes

| 名称       | 类型     | 可选值       | 默认值 | 说明                     |
| :--------- | :------- | :----------- | :----- | :----------------------- |
| changeSize | Booleans | true / false | true   | 是否可以改变宽度         |
| width      | number   | number       | 680    | 当前组件的宽度(必传)     |
| minwidth   | number   | number       | 240    | 当前组件的最小宽度       |
| maxwidth   | number   | number       | 680    | 当前组件的最大宽度       |
| show       | Booleans | true / false | true   | 显示隐藏内容组件         |
| resident   | Booleans | true / false | true   | 常驻收缩按钮             |
| classList  | string[] | []           | []     | 需要添加到组件上的样式类 |

### Event

| 名称           | 类型                                | 说明             |
| :------------- | :---------------------------------- | :--------------- |
| change         | ({width:number,show:boolean})=>void | 状态改变回调     |
| onUpdate:show  | (show:boolean)=>void                | 展开收起状态回调 |
| onUpdate:width | (width:number)=>void                | 宽度改变回调     |
