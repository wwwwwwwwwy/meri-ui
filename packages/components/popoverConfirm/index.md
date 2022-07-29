---
index: 0
text: 气泡确认框 PopoverConfirm
componentIndex: 4
sidebarDepth: 2
---

# 气泡确认框 PopoverConfirm

常用的操作按钮

## 演示

### 触发方式

<demo src="./test/trigger.vue" langue="vue"  title="触发演示" desc=" 可以通过trigger来设置触发方式，默认hover。"></demo>

### 带标题类

<demo src="./test/title.vue" langue="vue"  title="标题演示" desc=" 可以通过titlle来设置标题。"></demo>

### 二次确认

<demo src="./test/button.vue" langue="vue"  title="轻量二次确认弹窗演示" desc=" 可以通过传入字段来设置按钮类型，默认三种类型。"></demo>

### 轻量操作

<demo src="./test/default.vue" langue="vue"  title="轻量操作默认演示" desc=""></demo>

### 响应区域

<demo src="./test/placement.vue" langue="vue"  title="响应区域演示" desc=" 可以通过placement来设置响应区域"></demo>

## API

### Attributes

| 名称       | 类型   | 可选值            | 默认值  | 说明 | 必须 |
| :--------- | :----- | :---------------- | :------ | :------------- | :------ |
| trigger | String | hover/click | hover | 触发的方式 | No
| content | String | any | '' | 显示的内容，也可以通过 slot#content 传入 DOM | Yes
| placement | String | top-start/top/top-end/bottom-start/bottom/bottom-end/left-start/left/left-end/right-start/right/right-end | top | tips出现的位置 | No
| width | Number | AN | 0 | 自定义宽度, 默认元素撑开, 默认最大值为420 | No
| height | Number | AN | 0 | 自定义高度, 默认元素撑开, 默认最大值为480 | No
| title | String | any | '' | 自定义标题 | No
| isCancel | Boolean | true/false | false | 是否展示取消按钮 | No
| isConfirm | Boolean | true/false | false | 是否展示确认按钮 | No
| isDelete | Boolean | true/false | false | 是否展示删除按钮 | No
| cancelText | String | any | 取消 | 默认按钮自定义字段 | No
| confirmText | String | any | 确定 | 确定按钮自定义字段 | No
| deleteText | String | any | 删除 | 删除按钮自定义字段 | No
| isNotification | Boolean | true/false | false | 是否展示二次确认标题 | No

### Events

| 类型       | 参数   | 说明 |
| :--------- | :----- | :---------------- |
| @cancelEvent | (e?: event ) | 取消回调 
| @confirmEvent | (e?: event ) |  确定回调 
| @deleteEvent | (e?: event ) |  删除回调 
