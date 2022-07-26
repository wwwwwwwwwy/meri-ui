---
index: 0
text: 侧边栏
---

# 侧边栏 SidebarCustom

常用的侧边栏

## 演示

### 可拖动状态

  <m-SidebarCustom :changeSize="true" > </m-SidebarCustom>

### 宽度设置

<m-SidebarCustom  :width="300"> </m-SidebarCustom>

### 是否展示left框

<m-SidebarCustom :show="true"> </m-SidebarCustom>


## API

### Attributes

| 名称          | 类型      | 可选值                      | 默认值   | 说明           |
| :---------    | :-----   | :-------------------------- | :------ | :------------- |
| changeSize    | Booleans | true / false                | true    | 显示隐藏拖拽
| width         | number   | 240-680                      | 680     | 当前组件的大小(必穿)|
| show          | Booleans | true / false                 | true    | 显示隐藏左侧组件 |
