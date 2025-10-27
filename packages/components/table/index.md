---
index: 0
componentIndex: 4
text: 表格 Table
sidebarDepth: 2
---

# 表格 Table

## 基础表格

### 普通表格

<demo src="./test/BaseTable.vue" langue="vue"  title="展示表格" desc="基础表格数据展示">
</demo>

### 奇偶行变色

<demo src="./test/BaseTableEvenColor.vue" langue="vue"  title="通过evenColor控制开启奇偶行变色" desc="默认不开启">
</demo>

### 显示值格式化 Formatter

<demo src="./test/BaseTableFormatter.vue" langue="vue"  title="通过formatter回调进行相关的返回值控制" desc="默认不开启">
</demo>

### 表头说明

<demo src="./test/BaseTableDesc.vue" langue="vue"  title="展示表头" desc="表头列不同方式的展示">
</demo>

### 表头注释自定义图标

<demo src="./test/BaseTableDescIcon.vue" langue="vue"  title="自定义注释图标" desc="通过descIcon属性进行自定义图标，（图标名称从图标库中获取）">
</demo>

### 禁用表格中的复选框并 hover 文字提示

<demo src="./test/BaseTableCheckboxDisableText.vue" langue="vue"  title="禁用复选框提示" desc="通过设置 disableSelectAll+disableSelectAllText:表格复选框提示文字，columns.onlyShowText + onlyShow 列选择禁用文字提示，Row.checkDisableTip + disable 禁止选择文字提示 ，三个属性进行设置，切当前对应得对象必须是">
</demo>

### 表格文字朝向

<demo src="./test/BaseTableAlign.vue" langue="vue"  title="展示表头" desc="表头列不同方式的展示">
</demo>

### tooltip 渲染方式

<demo src="./test/BaseTableToolTip.vue" langue="vue"  title="tooltip 弹窗的定位方式" desc="默认absolut 定位,如果修改为fixed 的情况会直接渲染到body 上面，用来规避 table 父级 overflow:hidden 的情况">
</demo>

### showHeaderCheckbox 隐藏头部的复选框

<demo src="./test/showHeaderCheckbox.vue" langue="vue"  title="showHeaderCheckbox 隐藏头部复选框" desc="默认显示头部复选框,如果修改为false 则会隐藏头部的复选框">
</demo>

### 表格大小

<demo src="./test/BaseTableSize.vue" langue="vue"  title="表格大小" desc="表头高度：表头的高度默认分为两种尺寸，Medium常规表格：表头38px
，Small小尺寸表格：表头28px"> </demo>

### 表头配置

<demo src="./test/BaseTableSetting.vue" langue="vue"  title="表格大小" desc="适配规则
自定义表头默认占一个固定的列宽48px，不可拖动该列和隐藏
交互规则
1.点击「表头设置按钮」弹出浮层，通过勾选某对象的checkbox可控制是否在表格上显示。
2.浮层高度根据列表数量适配，默认最大高度不能超过表格高度；若下拉列表数据超过表格高度时，下拉列表需要将最末item截断展示
3.通过拖拽列表头部图标，可对列表进行排序，排序规则从上到下则代表表格数据类型从左到右排序；是否支持排序可配置，不可排序则无头部图标
4.建议将不可被隐藏的数据类型放在浮层中展示，「checkbox」置灰，并且在浮层中置顶。若不配置在浮层中浮层内的所有对象都可被取消选中">
</demo>

### 自定义内容单元格

<demo src="./test/BaseTableScope.vue" langue="vue"  title="自定义内容单元格" desc="适配规则
通过插槽完成表格内容的单元格自定义"> </demo>

### 自定义行样式

<demo src="./test/BaseTableCustomRowClass.vue" langue="vue"  title="自定义行样式" desc="通过回调函数完成自定义行样式">
</demo>

### 自定义空字符串

<demo src="./test/emptyText.vue" langue="vue"  title="自定义空字符串" desc="通过emptyText属性完成值为 null/undefind/''的值进行默认显示">
</demo>

### 禁用全选 Checkbox

<demo src="./test/BaseTableDisableSelectAll.vue" langue="vue"  title="禁用表格权限" desc="通过disableSelectAll属性控制表格全选">
</demo>

### 自定义内容行

<demo src="./test/BaseTableScopeRow.vue" langue="vue"  title="自定义内容行" desc="适配规则
通过插槽完成表格内容的内容行"> </demo>

### 自定义列宽

<demo src="./test/BaseTableDrag.vue" langue="vue"  title="自定义列宽" desc="可以通过手动拖动的情况完成调整列宽">
</demo>

### 保存拖拽后的列宽以及表头显示隐藏的设置

<demo src="./test/BaseTableSetChange.vue" langue="vue"  title="修改表格信息后的回调" desc="通过修改表格信息后的回调来进行，保存相关的值来保证重新渲染之后还保留修改后的痕迹">
</demo>

### 自定义列宽（有分割线的情况）

<demo src="./test/BaseTableDragLine.vue" langue="vue"  title="自定义列宽" desc="有分割线的时候，按钮是不显示的">
</demo>

### 固定列

<demo src="./test/BaseTableDragFixed.vue" langue="vue"  title="自定义列宽" desc="可以通过手动拖动的情况完成调整列宽">
</demo>

### 多选操作

<demo src="./test/BaseTableTooltips.vue" langue="vue"  title="自定义列宽" desc="有分割线的时候，按钮是不显示的">
</demo>

### 列设置展开收起全选

<demo src="./test/BaseTableSettingAllExpand.vue" langue="vue"  title="列设置展开收起全选" desc="通过属性控制列设置展开收起全选">
</demo>

### 设置列必须显示

<demo src="./test/BaseTableOnlyShow.vue" langue="vue"  title="设置列必须显示" desc="通过onlyShow属性设置对应得列必须显示">
</demo>

## 树形表格

### 普通树形表格

<demo src="./test/RreeTable.vue" langue="vue"  title="自定义列宽" desc="有分割线的时候，按钮是不显示的">
</demo>

<demo src="./test/lastStageGray.vue" langue="vue"  title="末级变为灰色" desc="将树形菜单中二级以下的末级节点的底色变为灰色">
</demo>

### 普通树形表格整体展开收起

<demo src="./test/RreeTableAllExpand.vue" langue="vue"  title="树形行内容整体展开收起" desc="通过属性控制树形表格整体展开收起">
</demo>

### 普通树形表格滚动至对应行

<demo src="./test/RreeTableScroll.vue" langue="vue"  title="滚动至对应行" desc="调用表格暴露的scrollToById方法将表格体内容滚动至对应行">
</demo>

### 普通树形表格复选不联动

<demo src="./test/RreeTableUnTreeLinkage.vue" langue="vue"  title="树形选择不进行联动" desc="默认树形表格的复选进行联动，需要设置当前的属性false来取消联动">
</demo>

### 自定义单元格样式

<demo src="./test/RreeTableCustomCellStyle.vue" langue="vue"  title="通过回调函数修改每个单元格的样式和样式类" desc="样式类更适合需要修改单元格内部内容的样式">
</demo>

### 自定义行树形表格

<demo src="./test/TreeTableRowScope.vue" langue="vue"  title="自定义内容行" desc="通过属性控制当前行是否通过插槽显示">
</demo>

### 已选择项弹窗

<demo src="./test/RreeTableTooltips.vue" langue="vue"  title="自定义内容行" desc="通过属性控制当前行是否通过插槽显示">
</demo>

### 可配置功能

<demo src="./test/RreeTableCommon.vue" langue="vue"  title="可配置功能项" desc="可配置功能「表头设置」、「固定列设置」、「自定义列宽」、「分割线」、「表格尺寸」功能可供配置，具体规则同基础表格">
</demo>

## 合并单元格表格

### 多层级表头

<demo src="./test/MergeTable.vue" langue="vue"  title="可配置功能项" desc="可配置功能「表头设置」、「固定列设置」、「自定义列宽」、「分割线」、「表格尺寸」功能可供配置，具体规则同基础表格">
</demo>

### 多层级表头合并数据行

<demo src="./test/MergeTableMergeRow.vue" langue="vue"  title="可配置功能项" desc="可配置功能「表头设置」、「固定列设置」、「自定义列宽」、「分割线」、「表格尺寸」功能可供配置，具体规则同基础表格">
</demo>

### 多层级表头多选弹窗

<demo src="./test/MergeTableTooltips.vue" langue="vue"  title="可配置功能项" desc="可配置功能「表头设置」、「固定列设置」、「自定义列宽」、「分割线」、「表格尺寸」功能可供配置，具体规则同基础表格">
</demo>

## API

### Table Attr

| 名称                 | 类型                                                                                                                   | 可选值/示例                          | 默认值    | 说明                                                            |
| :------------------- | :--------------------------------------------------------------------------------------------------------------------- | :----------------------------------- | :-------- | :-------------------------------------------------------------- |
| checkbox             | Boolean                                                                                                                |                                      | false     | 表格允许复选                                                    |
| evenColor            | Boolean                                                                                                                |                                      | false     | 是否开启奇偶行变色                                              |
| setting              | Boolean                                                                                                                |                                      | false     | 设置对应的列展示                                                |
| columns              | Column[]                                                                                                               | 例如：`{dataIndex:"1",title:"标题"}` | {}        | 列信息                                                          |
| dataSource           | Row                                                                                                                    | 例如：`{id:"1"}`                     | {}        | 节点唯一标识                                                    |
| size                 | string                                                                                                                 | medium / small                       | medium    | 表格尺寸                                                        |
| colunmMinWidth       | number                                                                                                                 | 100                                  | 89        | 最小宽                                                          |
| mergeMethod          | `(row: Row, col: Column, rowIndex: number, colIndex: number,isCheckbox:boolean) => { rowspan: number,colspan: number}` |                                      | undefined | 合并行的回调                                                    |
| columnLine           | Boolean                                                                                                                | true/ false                          | false     | 是否显示列的竖线                                                |
| resizable            | Boolean                                                                                                                | true/ false                          | false     | 是否可以通过设置面板拖拽列的排序（合并表头的情况下无效）        |
| disableSelectAll     | Boolean                                                                                                                | true/ false                          | false     | 禁用全选 CheckBox                                               |
| rowClassName         | `(row: Row, rowIndex: number) => string`                                                                               |                                      | undefined | 自定义行样式                                                    |
| activeRows           | String[]                                                                                                               | 例如：`["id-1"]`                     | undefined | 需要高亮显示的行                                                |
| treeLinkage          | Boolean                                                                                                                | true/ false                          | true      | 树形表格复选的时候是否联动（默认上下级联动）                    |
| emptyText            | String                                                                                                                 | "--"                                 | ""        | 当值不为空时，单元格 null/undefined/空字符串，自动转为传入值    |
| cellClassNameFn      | `(row: Row, col: Column) => string[]`                                                                                  |                                      | undefined | 单元格 Td 的样式类回调                                          |
| cellIdFn             | `(row: Row, col: Column) => string`                                                                                    |                                      | undefined | 单元格 Td 的 Id 回调                                            |
| cellStyleFn          | `(row: Row, col: Column) => object`                                                                                    |                                      | undefined | 单元格 Td 的内联样式回调                                        |
| tooltipPosition      | string                                                                                                                 | absolute/fixed                       | undefined | tooltip 的渲染方式                                              |
| showHeaderCheckbox   | boolean                                                                                                                | true/ false                          | true      | checkbox 设置为 true 的是否，该属性可以控制是否隐藏头部的复选框 |
| settingAllExpand     | boolean                                                                                                                | true/ false                          | false     | 列设置弹窗中是否出现全部展开的复选框                            |
| settingConfirmText   | string                                                                                                                 | ""                                   | "确定"    | 列设置弹窗中确定按钮的文本                                      |
| settingCancelText    | string                                                                                                                 | ""                                   | "取消"    | 列设置弹窗中取消按钮的文本                                      |
| disableSelectAllText | string                                                                                                                 | ""                                   | ""        | disableSelectAll 设置为 true 时，hover 显示的提示文字           |
| lastStageGray        | Boolean                                                                                                                | true/ false                          | fales     | 将树形表格中，层级为非顶级节点的最末级行底色修改为--gray-50     |

### Column Attr

| 名称            | 类型                                                                  | 可选值/示例                          | 默认值  | 说明                                                                                                            |
| :-------------- | :-------------------------------------------------------------------- | :----------------------------------- | :------ | :-------------------------------------------------------------------------------------------------------------- |
| title           | string                                                                |                                      |         | （必填）列头显示文字                                                                                            |
| dataIndex       | string                                                                |                                      |         | （必填）列数据在数据项中对应的 Key                                                                              |
| sorter          | boolean                                                               |                                      | false   | 是否的进行排序                                                                                                  |
| sortOrder       | string                                                                | ascend\|descend\|default             | default | 默认排序顺序                                                                                                    |
| fixed           | string\|boolean                                                       | left \ center \ right \ true \ false | false   | 列是否固定,可选 true(等效于 left) 'left' 'right'                                                                |
| resizable       | boolean                                                               | false                                | false   | 是否可拖动调整宽度，此时                                                                                        |
| children        | Column[]                                                              | []                                   | []      | 子列，合并表头时进行使用                                                                                        |
| desc            | string                                                                |                                      | false   | 描述信息                                                                                                        |
| descIcon        | string                                                                |                                      | false   | 描述信息的图标                                                                                                  |
| onlyShow        | boolean                                                               | true/ false                          | false   | 强制显示，不可通过设置弹窗取消选中                                                                              |
| checked         | string                                                                | `checked`/ `uncheck` / `notNull`     | uncheck | 当前列是否显示，可以通过设置弹窗进行修改                                                                        |
| align           | string                                                                | 'left' / 'right' / 'center'          | left    | 文字对其方式                                                                                                    |
| ellipsis        | boolean                                                               | true/ false                          | false   | 超过宽度将自动省略。                                                                                            |
| width           | number                                                                |                                      | 0       | 列宽度                                                                                                          |
| minWidth        | number                                                                |                                      | 89      | 拖动列最小宽度，会受到表格自动调整分配宽度影响                                                                  |
| maxWidth        | number                                                                |                                      |         | 拖动列最大宽度                                                                                                  |
| weight          | number                                                                |                                      | 1       | 按照权重进行列宽度进行划分(相对于其他列的宽度进行比较，weight 和 width 同时设置时，weight 优先级更高，默认为 1) |
| sortCallBack    | (col: Column, state: SortOrder, rows: Row[]) => Row[]                 |                                      |         | 当前列的排序方法（只需要排序相同级，树形菜单会进行递归调用）                                                    |
| formatter       | (row: Row, col: Column, rowIndex: number, colIndex: number) => string |                                      |         | 表格体中每个单元格中显示的文本获取回调函数,入参包括行信息，列信息，返回值必须为字符串。并将文本渲染到单元格中   |
| textNotEllipsis | boolean                                                               | true/ false                          | false   | 开启后表格 body 内部的对应列不会进行超出省略。                                                                  |
| onlyShowText    | string                                                                | ""                                   | ""      | onlyShow 设置为 true 时，hover 提示的文字                                                                       |

### Row Attr

| 名称               | 类型     | 可选值/示例  | 默认值 | 说明                                                                                                        |
| :----------------- | :------- | :----------- | :----- | :---------------------------------------------------------------------------------------------------------- |
| id                 | string   |              |        | （必填）当前行 Id                                                                                           |
| children           | Row[]    |              |        | 树形表格使用                                                                                                |
| checked            | boolean  |              | false  | 当前行是否被选中(设置复现框的时候可以附加默认值)                                                            |
| disable            | boolean  |              | false  | 当前行是否被禁用选中(设置复现框的时候可以附加默认值)                                                        |
| checkbox           | boolean  |              | false  | 在第一列的表格中显示复选框（树形菜单使用）                                                                  |
| open               | boolean  | true \ false | false  | 当前行是否展开（树形菜单使用）                                                                              |
| loading            | boolean  | true \ false | false  | 用于是否在远程加载数据，修改当前加载的状态                                                                  |
| slot               | boolean  | true \ false | true   | 是否通过 row:slot 插槽对该行信息的渲染                                                                      |
| children           | Column[] | []           | []     | 子行，树形菜单使用                                                                                          |
| checkDisableTip    | string   | ""           | ""     | disable 为 true 时，hover 显示的提示文字                                                                    |
| [propName: string] | any      |              | false  | 在 Colum 的 dataIndex 都必须包含在该行信息中（合并表头的单元格最末级列的 dataIndex 必须包含在当前的表格中） |

### Slots

| 名称          | 类型                          | 可选值/示例 | 默认值 | 说明                                       |
| :------------ | :---------------------------- | :---------- | :----- | :----------------------------------------- |
| tooltip       | `({checkeds:Row[]}) => Vnode` |             | null   | 选中后头部弹窗的插槽                       |
| col.dataIndex | `(Row) => Vnode`              |             | null   | 表格数据中 col.dataIndex 对应列的渲染插槽  |
| row           | `({ Row, Index })=>Vnode`     |             | null   | 当 Row.slot 为 true 时会通过该插槽进行渲染 |
| nodata        | `()=>Vnode`                   |             | null   | 通过 nodata 插槽自定义暂无数据时的配图     |

### Event

| 名称           | 类型                                             | 可选值/示例 | 默认值 | 说明                                                                                                                 |
| :------------- | :----------------------------------------------- | :---------- | :----- | :------------------------------------------------------------------------------------------------------------------- |
| checkedChange  | `({items:Row[],selecteds:Row[]}) => void`        |             | null   | items 当前操作的行，以及影响的行例如：树形菜单取消选中第二级会把第一级和其子集都返回，selecteds 当前列表已经选中的行 |
| sortChange     | `({col:Column,state:string}) => void`            |             | null   | 排序点击事件                                                                                                         |
| rowClick       | `(e: Event, row: Row) => void`                   |             | null   | 行点击事件                                                                                                           |
| expandChange   | `(e: Event, openState:boolean,row: Row) => void` |             | false  | 树形展开收起的回调                                                                                                   |
| tableSetCancel | `(columns: Column[]) => void`                    |             |        | 表格列设置弹窗确定回调                                                                                               |
| tableSetSumit  | `(columns: Column[]) => void`                    |             |        | 表格列设置弹窗取消回调                                                                                               |
| tableSetReset  | `(columns: Column[]) => void`                    |             |        | 表格列设置弹窗重置回调                                                                                               |

### Exposes

| 名称           | 说明                   | 类型                  |
| :------------- | :--------------------- | :-------------------- |
| resetScrollbar | 恢复滚动条的位置       | `() => void`          |
| refScrollbar   | 滚动条的 ref 对象      | `Ref<HTMLDivElement>` |
| scrollToById   | 将表格内容滚动至对应行 | `(id:string)=>void`   |
