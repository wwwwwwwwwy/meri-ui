---
index: 0
text: 提示说明 Tips
componentIndex: 4
sidebarDepth: 2
---

# 提示说明 Tips

常用的操作按钮

## 演示

### 主题

<demo src="./test/effect.vue" langue="vue"  title="主题演示" desc=" 可以通过effect来设置主题，默认dark。"></demo>

### 触发方式

<demo src="./test/trigger.vue" langue="vue"  title="触发演示" desc=" 可以通过trigger来设置触发方式，默认hover。"></demo>

### 插槽传入

<demo src="./test/content.vue" langue="vue"  title="内容演示" desc=" 可以通过content来设置需要展示的内容。也可用!#content插槽传入"></demo>

### 响应区域

<demo src="./test/placement.vue" langue="vue"  title="方向演示" desc=" 可以通过placement来设置响应区域，默认top。"></demo>

### 自定义尺寸

<demo src="./test/max.vue" langue="vue"  title="尺寸演示" desc="默认最大的高度宽度。支持自定义width/height."></demo>

## API

### Attributes

| 名称       | 类型   | 可选值            | 默认值  | 说明 | 必须 |
| :--------- | :----- | :---------------- | :------ | :------------- | :------ |
| effect | String | dark/light | dark | 默认提供的主题 | No
| trigger | String | hover/click | hover | 触发的方式 | No
| content | String | any | '' | 显示的内容，也可以通过 slot#content 传入 DOM | Yes
| placement | String | top-start/top/top-end/bottom-start/bottom/bottom-end/left-start/left/left-end/right-start/right/right-end | tips出现的位置 | No
| width | Number | AN | 0 | 自定义宽度, 默认元素撑开, 默认最大值为420 | No
| height | Number | AN | 0 | 自定义高度, 默认元素撑开, 默认最大值为480 | No
