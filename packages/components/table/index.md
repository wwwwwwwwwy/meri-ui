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

### 表头说明

<demo src="./test/BaseTableDesc.vue" langue="vue"  title="展示表头" desc="表头列不同方式的展示">
</demo>

### 表格文字朝向

<demo src="./test/BaseTableAlign.vue" langue="vue"  title="展示表头" desc="表头列不同方式的展示">
</demo>

### 表格大小

<demo src="./test/BaseTableSize.vue" langue="vue"  title="表格大小" desc="表头高度：表头的高度默认分为两种尺寸，Medium常规表格：表头38px
，Small小尺寸表格：表头28px">
</demo>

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
通过插槽完成表格内容的单元格自定义">
</demo>

### 自定义内容行

<demo src="./test/BaseTableScopeRow.vue" langue="vue"  title="自定义内容行" desc="适配规则
通过插槽完成表格内容的内容行">
</demo>

### 自定义列宽

<demo src="./test/BaseTableDrag.vue" langue="vue"  title="自定义列宽" desc="可以通过手动拖动的情况完成调整列宽">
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


## 树形表格

### 普通树形表格
<demo src="./test/RreeTable.vue" langue="vue"  title="自定义列宽" desc="有分割线的时候，按钮是不显示的">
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
