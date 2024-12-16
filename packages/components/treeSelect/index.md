---
index: 0
text: 树选择 TreeSelect
componentIndex: 1
sidebarDepth: 2
---

# 树选择 TreeSelect

## 类型

<figure style="display:flex">
    <demo style="flex:1;flex-shrink:0;margin-right:20px;" src="./test/test.vue" langue="vue"  title="单选树选择"></demo>
</figure>

## API

### **注：该组件由 Select 和 Tree 组件组合而成，除该页面展示参数外，slot 等其余参数参考[Select](https://gapmdev.persagy.com/meri-plus/packages/components/select/#api)和[Tree](https://gapmdev.persagy.com/meri-plus/packages/components/tree/#api)组件文档**

### 属性

| 名称           | 类型    | 可选值        | 默认值   | 说明                                       |
| :------------- | :------ | :------------ | :------- | :----------------------------------------- |
| hasConfirm     | Boolean | true/ false   | false    | 是否支持确认按钮                           |
| searchable     | Boolean | true/ false   | false    | 是否支持搜索功能                           |
| mode           | String  | tags/multiple | multiple | 选中后回显样式 multiple 为个数 tags 为标签 |
| disabled       | Boolean | true/ false   | false    | 是否禁用                                   |
| showParentName | Boolean | true/ false   | true     | 触发器是否显示子父级路径                         |
| searchShowParentName | Boolean | true/ false   | false     | 搜索面板是否显示子父级路径,默认false时回显跟随checkStrictly设置                      |
| loading        | Boolean | true/ false   | false    | tree为空时是否展示loading动画               |

### 事件

| 名称     | 参数                                 | 说明                                                                |
| :------- | :----------------------------------- | :------------------------------------------------------------------ |
| change | (ids:TreeNode[],selectNode:TreeNode) | 选中回调，ids 为已选中节点 id 数组，selectNode 为当前选中的节点信息 |
| blur | -- | 失焦事件 |

### 方法

| 名称     | 参数       | 说明             |
| :------- | :--------- | :--------------- |
| checkAll | true/false | 全选或者取消全选 |
