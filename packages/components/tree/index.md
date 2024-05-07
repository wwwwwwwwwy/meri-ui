---
index: 0
componentIndex: 4
text: 树 Tree
sidebarDepth: 2
---

# 树 Tree

## 展示树


## API

### 属性

| 名称              | 类型            | 可选值/示例                                                | 默认值 | 说明                                                                                                                   |
| :---------------- | :-------------- | :--------------------------------------------------------- | :----- | :--------------------------------------------------------------------------------------------------------------------- |
| data              | Array           |                                                            | []     | 树结构数据                                                                                                             |
| v-model           | Array           |                                                            | []     | 已选中选中节点信息                                                                                                     |
| props             | Object          | 例如：`{label:"name",children:"list",class:"mytree-node"}` | {}     | 可配置节点信息，如节点显示的 label 对应字段、children 对应字段，以及节点 class 名配置                                  |
| nodeKey           | String          |                                                            | id     | 节点唯一标识                                                                                                           |
| multiple          | Boolean         | true / false                                               | false  | 是否开启多选                                                                                                           |
| defaultExpandAll  | Boolean         | true / false                                               | false  | 是否默认全部展开                                                                                                       |
| notNull           | Boolean         | true/ false                                                | true   | 是否返回半选状态的数据                                                                                                 |
| checkStrictly     | Boolean         | true/ false                                                | false  | 在多选的情况下是否严格的遵循父子不互相关联的做法                                                                       |
| returnParentNode  | Boolean         | true/ false                                                | false  | 在多选的情况下change事件中是否返回父节点已勾选数据，与checkStrictly冲突                                                                      |
| lastStage         | Boolean         | true/ false                                                | false  | 是否仅末级可选                                                                                                         |
| virtual           | Boolean         | true/ false                                                | false  | 是否启用虚拟列表                                                                                                       |
| filterNodeMethod  | String/Function |                                                            |        | 树筛选关键字或过滤函数                                                                                                 |
| filterValue       | String          |                                                            |        | 树筛选关键字                                                                                                           |
| detachCheckAction | Boolean         | true/ false                                                | false  | 多选状态下是否将 check 动作与行点击事件分离                                                                            |
| readonly          | Boolean         | true/ false                                                | false  | 是否只读，该树只做展示                                                                                                 |
| height            | Number          |                                                            | 0      | 默认高度 100%                                                                                                          |
| itemHeight        | Number          |                                                            | 40     | 节点默认高度，虚拟列表渲染时计算使用                                                                                   |
| indent            | Number          |                                                            | 14     | 水平缩进长度                                                                                                           |
| detachHoverAction | Boolean         | true/ false                                                | false  | 是否将hover动作分离                                                                                                    |
| widthAuto         | Boolean         | true/ false                                                | false  | 树宽度是否自适应    
| selectedExpand         | Boolean         | true/ false                                                | true  | 选中项是否展开，默认展开                                   |
| multipleHighlight         | Boolean         | true/ false                                                | false  | 多选情况下行是否高亮        |
| highlightItem         | String         |                                                 | ''  | 手动定义当前高亮元素的id或者自定义nodeKey 默认是空串       |
| checkHighlight         | Boolean         | true/ false                                                | true  | 多选情况下勾选节点是否高亮当前行        |
| searchAsTree         | Boolean         | true/ false                                                | false  | 搜索面板是否以树型展示结果        |
### 事件

| 名称     | 参数                                 | 说明                                                                |
| :------- | :----------------------------------- | :------------------------------------------------------------------ |
| change | (ids:TreeNode[],selectNode:TreeNode,currentNode:TreeNode) | 选中回调，ids 为已选中节点 id 数组，selectNode 为当前选中的节点信息,currentNode 为当前操作的节点信息,如为空则该change事件非交互产生 |
| nodeClick | (currentNode:TreeNode) | 节点点击回调，currentNode 为当前操作的节点信息 |
| nodeEnter | (e:Event,currentNode:TreeNode) | 节点鼠标移入回调，currentNode 为当前的节点信息 |
| nodeLeave | (e:Event,currentNode:TreeNode) | 节点鼠标移出回调，currentNode 为当前的节点信息 |
| nodeExpand | (currentNode:TreeNode) | 节点展开事件，currentNode 为当前的节点信息 |
| nodeCollapse | (currentNode:TreeNode) | 节点收起事件，currentNode 为当前的节点信息 |

### 方法

| 名称     | 参数                                 | 说明                                                                |
| :------- | :----------------------------------- | :------------------------------------------------------------------ |
| checkAll | (status:Boolean) | 多选情况下的可选节点的全选/全不选 |
| changeExpand | (status:Boolean) | 展开/收起 整颗树 |

### Slot

| 名称       | 说明       |
| :--------- | :--------- |
| nodePrefix | 节点前缀   |
| nodeSuffix | 节点后缀   |
| rowSuffix  | 节点行后缀 |
| nodeSlot | 节点插槽,用于自定义渲染节点 |
