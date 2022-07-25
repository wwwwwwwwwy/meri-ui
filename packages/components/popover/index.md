---
index: 0
text: 气泡确认框 Popover
sidebarDepth: 2
---

# 气泡确认框 Popover

常用的操作按钮

## 演示

### 主题

<demo src="./test/effect.vue" langue="vue"  title="主题演示" desc=" 可以通过effect来设置主题，默认dark。"></demo>


## API

### Attributes

| 名称       | 类型   | 可选值            | 默认值  | 说明 | 必须 |
| :--------- | :----- | :---------------- | :------ | :------------- | :------ |
| effect | String | dark/light | dark | 默认提供的主题 | No
| trigger | String | hover/click | hover | 触发的方式 | No
| content | String | any | '' | 显示的内容，也可以通过 slot#content 传入 DOM | Yes
| placement | String | top-start/top/top-end/bottom| top | tips出现的位置 | No
| width | Number | AN | 0 | 自定义宽度, 默认元素撑开, 默认最大值为420 | No
| height | Number | AN | 0 | 自定义高度, 默认元素撑开, 默认最大值为480 | No
