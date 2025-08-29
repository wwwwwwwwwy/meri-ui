***

index: 0
componentIndex: 4
text: 树 Tree
sidebarDepth: 2
---------------

# 树1 3Tree

## 展示树

<demo src="./test/base-tree.vue" langue="vue"  title="展示树" desc="基础树形数据展示">
</demo>

## 可选树

### 单选树

#### 子父级单独作为选项都可选择

<demo src="./test/radio-tree.vue" langue="vue"  title="子父级单独作为选项都可选择" desc="若每级节点都可点击，则点击整行即为选中内容，点击「箭头」则为展开和收起树结构"></demo>

#### 仅末级可选

<demo src="./test/radio-tree-lastStage.vue" langue="vue"  title="仅末级可选" desc="默认每一级都可选中,lastStage为true可以设置仅末级可选，若仅末级节点可点击，则点击父级整行为展开收起，点击整行末级为选中内容"></demo>

#### 在树结构中有多个插槽，插入状态和操作

<figure style="display:flex">
    <demo src="./test/radio-tree-slot.vue" style="flex:1;flex-shrink:0;margin-right:20px;" langue="vue"  title="节点前后插槽" desc="在节点前后，以及节点行末尾留有插槽可供使用，作用域内可以获取到当前节点信息并自定义渲染"></demo>
    <demo src="./test/radio-tree-nodeSlot.vue" style="flex:1;flex-shrink:0;" langue="vue"  title="节点自定义渲染" desc="通过插槽方式对当前节点进行自定义渲染"></demo>
</figure>

### 多选树

#### multiple 为 true 开启多选

 

<figure style="display:flex">
    <demo style="flex:1;flex-shrink:0;" src="./test/check-tree-hideCheckbox.vue" langue="vue"  title="只有顶级可选" desc="节点属性hideCheckbox设置为true时，多选下的节点前checkbox不做展示">
    </demo>
</figure>

#### 多选树有两种点击交互逻辑，可通过 detachCheckAction 字段来设置是否将 check 事件同文字点击事件分离出来，默认为 false 不分离

 

#### 若子父级都单独作为一个选项存在

<figure style="display:flex">
    <demo style="flex:1;flex-shrink:0;margin-right:20px;" src="./test/check-tree.vue" langue="vue"  title="分离前" desc="点击箭头（即为展开和收起树级）、点击Checkbox和点击文字内容（即为选中内容）为两个事件">
</demo>
    <demo style="flex:1;flex-shrink:0;" src="./test/check-tree-detachCheckAction.vue" langue="vue"  title="分离后" desc="点击箭头（即为展开和收起树级）、点击Checkbox（勾选该内容）、点击文字内容（选中该字段并响应其详情内容）为三个事件">
</demo>
</figure>
&emsp;

#### 若仅末级节点可选中，父级本身不承载内容仅作为分类存在

<figure style="display:flex">
    <demo style="flex:1;flex-shrink:0;margin-right:20px;" src="./test/check-tree-lastStage.vue" langue="vue"  title="分离前" desc="点击父级整行为展开和收起操作;点击Checkbox和点击文字内容（即为选中内容）为一个事件">
</demo>
    <demo style="flex:1;flex-shrink:0;" src="./test/check-tree-lastStage-detachCheckAction.vue" langue="vue"  title="分离后" desc="点击父级整行为展开和收起操作;点击Checkbox（勾选该内容）、点击文字内容（选中该字段并响应其详情内容）为两个事件">
</demo>
</figure>
&emsp;

#### 若子父级联动，即勾选子级父级为半选状态

<figure style="display:flex">
    <demo style="flex:1;flex-shrink:0;margin-right:20px;" src="./test/check-tree-notCheckStrictly.vue" langue="vue"  title="分离前" desc="点击父级，点击箭头（即为展开和收起树级）、点击Checkbox和点击文字内容（即为选中内容）为两个事件；点击子级，点击Checkbox和点击文字内容（即为选中内容）为一个事件。">
</demo>
    <demo style="flex:1;flex-shrink:0;" src="./test/check-tree-notCheckStrictly-detachCheckAction.vue" langue="vue"  title="分离后" desc="点击父级，点击箭头（即为展开和收起树级）、点击Checkbox（勾选该内容）、点击文字内容（选中该字段并响应其详情内容）为三个事件；点击子级，点击Checkbox（勾选该内容）、点击文字内容（选中该字段并响应其详情内容）为两个事件">
</demo>
</figure>

### 分段hover样式

<figure style="display:flex">
    <demo style="flex:1;flex-shrink:0;margin-right:20px;" src="./test/radio-tree-detachHoverAction.vue" langue="vue"  title="单选" desc="节点hover样式和选择器分离">
</demo>
    <demo style="flex:1;flex-shrink:0;" src="./test/check-tree-checkStrictly-detachHoverAction.vue" langue="vue"  title="多选" desc="节点hover样式和选择器分离">
</demo>
</figure>

## 虚拟树

### virtual 为 true 启用虚拟 tree

<figure>
    <demo src="./test/virtual-tree.vue" langue="vue"  title="虚拟树" desc="解决多节点情况下元素过多造成的浏览器卡顿和崩溃情况">
    </demo>
</figure>

## 节点点击前回调

<figure>
    <demo src="./test/radio-tree-beforeClick.vue" langue="vue"  title="节点点击前回调" desc="解决部分业务节点点击前处理或拦截">
    </demo>
</figure>

## 节点懒加载

<figure>
    <demo src="./test/radio-tree-lazy.vue" langue="vue"  title="节点懒加载" desc="解决业务节点过多或异步请求的问题">
    </demo>
</figure>

## API

### 属性

| 名称              | 类型            | 可选值/示例                                                | 默认值 | 说明                                                                                                                   |
| :---------------- | :-------------- | :--------------------------------------------------------- | :----- | :--------------------------------------------------------------------------------------------------------------------- |
| data              | Array           |                                                            | \[]     | 树结构数据                                                                                                             |
| v-model           | Array           |                                                            | \[]     | 已选中选中节点信息                                                                                                     |
| props             | Object          | 例如：`{label:"name",children:"list",class:"mytree-node"}` | {}     | 可配置节点信息，如节点显示的 label 对应字段、children 对应字段，以及节点 class 名配置                                  |
| nodeKey           | String          |                                                            | id     | 节点唯一标识                                                                                                           |
| multiple          | Boolean         | true / false                                               | false  | 是否开启多选                                                                                                           |
| defaultExpandAll  | Boolean         | true / false                                               | false  | 是否默认全部展开                                                                                                       |
| notNull           | Boolean         | true/ false                                                | true   | 是否返回半选状态的数据                                                                                                 |
| checkStrictly     | Boolean         | true/ false                                                | false  | 在多选的情况下是否严格的遵循父子不互相关联的做法                                                                       |
| returnParentNode  | Boolean         | true/ false                                                | false  | 在多选的情况下change事件中是否返回父节点已勾选数据，与checkStrictly冲突                                                                      |
| lastStage         | Boolean         | true/ false                                                | false  | 是否仅末级可选                                                                                                         |
| virtual           | Boolean         | true/ false                                                | false  | 是否启用虚拟列表                                                                                                       |
| filterNodeMethod  | Function |                                                            |        | 树筛选过滤函数                                                                                                 |
| filterValue       | String          |                                                            |        | 树筛选关键字                                                                                                           |
| detachCheckAction | Boolean         | true/ false                                                | false  | 多选状态下是否将 check 动作与行点击事件分离                                                                            |
| readonly          | Boolean         | true/ false                                                | false  | 是否只读，该树只做展示                                                                                                 |
| height            | Number          |                                                            | 0      | 默认高度 100%                                                                                                          |
| itemHeight        | Number          |                                                            | 40     | 节点默认高度，虚拟列表渲染时计算使用                                                                                   |
| indent            | Number          |                                                            | 14     | 水平缩进长度                                                                                                           |
| detachHoverAction | Boolean         | true/ false                                                | false  | 是否将hover动作分离                                                                                                    |
| widthAuto         | Boolean         | true/ false                                                | false  | 树宽度是否自适应\
| selectedExpand         | Boolean         | true/ false                                                | true  | 选中项是否展开，默认展开                                   |
| multipleHighlight         | Boolean         | true/ false                                                | false  | 多选情况下行是否高亮        |
| highlightDisabled         | Boolean         | true/ false                                                | true  | 多选情况下禁用节点是否可以高亮        |
| highlightItem         | String         |                                                 | ''  | 手动定义当前高亮元素的id或者自定义nodeKey 默认是空串       |
| checkHighlight         | Boolean         | true/ false                                                | true  | 多选情况下勾选节点是否高亮当前行        |
| searchAsTree         | Boolean         | true/ false                                                | false  | 搜索面板是否以树型展示结果        |
| dataAutoSelect         | Boolean         | true/ false                                                | true  | 特殊场景适用，为false时树data节点checked状态由数据控制且不会触发自动计算关联节点勾选状态        |
| beforeClick  | Function |                                                            |        | 节点点击事件前钩子函数，会返回当前点击节点，上一个点击节点，和放行函数，若放行函数不执行则该次点击无效|
| lazy         | Boolean         | true/ false                                                | false  | 懒加载节点，需配合load属性使用,可懒加载节点通过children对应字段标记        |
| load         | Function         |  (node,done)=>done(\[])                                              |   | lazy为true时生效,节点展开前触发,函数形参为当前节点和回调函数，回调函数中需返回数据为当前节点的子节点数据 |
| setNodeClass         | Function         |  (node)=>string                                                  |   | 渲染节点时，给单个节点DOM添加样式类 |

### 事件

| 名称     | 参数                                 | 说明                                                                |
| :------- | :----------------------------------- | :------------------------------------------------------------------ |
| change | (ids:TreeNode\[],selectNode:TreeNode,currentNode:TreeNode) | 选中回调，ids 为已选中节点 id 数组，selectNode 为当前选中的节点信息,currentNode 为当前操作的节点信息,如为空则该change事件非交互产生 |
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
| searchSlot | 搜索面板插槽,用于自定义搜索结果面板 |

### 节点属性

| 名称       | 说明       |
| :--------- | :--------- |
| id |  节点默认唯一标识 可通过配置修改字段|
| name |  节点默认label 可通过配置修改字段  |
| children  | 节点子集 |
| uncheckable | 节点是否不可选 |
| disabled | 节点是否禁用 |
