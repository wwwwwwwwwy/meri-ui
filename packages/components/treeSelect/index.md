---
index: 0
text: TreeSelect 树选择
sidebarDepth: 2
---
# TreeSelect 树选择

## 类型
<figure style="display:flex">
    <demo style="flex:1;flex-shrink:0;margin-right:20px;" src="./test/base-radio.vue" langue="vue"  title="单选树选择"></demo>
    <demo style="flex:1;flex-shrink:0;margin-right:20px;" src="./test/base-check.vue" langue="vue"  title="多选树选择"></demo>
    <demo style="flex:1;flex-shrink:0;margin-right:20px;" src="./test/base-search.vue" langue="vue"  title="可搜索树选择"></demo>
</figure>

### 单选树
<figure style="display:flex">
    <demo style="flex:1;flex-shrink:0;margin-right:20px;" src="./test/base-radio-lastStage.vue" langue="vue"  title="仅子级可选"></demo>
    <demo style="flex:1;flex-shrink:0;margin-right:20px;" src="./test/base-radio-notLastStage.vue" langue="vue"  title="子父级单独作为选项都可选择"></demo>
</figure>

### 多选树
<figure style="display:flex">
    <demo style="flex:1;flex-shrink:0;margin-right:20px;" src="./test/base-check.vue" langue="vue"  title="子父级联动" desc="即勾选子级，父级显示为半选状态"></demo>
    <demo style="flex:1;flex-shrink:0;margin-right:20px;" src="./test/base-check-checkStrictly.vue" langue="vue"  title="子父级不联动" desc="子父级都可选，且父级作为单独的一个选项，即勾选子级，父级没有半选状态"></demo>
    <demo style="flex:1;flex-shrink:0;margin-right:20px;" src="./test/base-check-lastStage.vue" langue="vue"  title="仅子级可选" desc=""></demo>
</figure>

### 搜索树
<figure style="display:flex">
    <demo style="flex:1;flex-shrink:0;margin-right:20px;" src="./test/base-search-check.vue" langue="vue"  title="子父级联动" desc="即勾选子级，父级显示为半选状态"></demo>
    <demo style="flex:1;flex-shrink:0;margin-right:20px;" src="./test/base-search-check-checkStrictly.vue" langue="vue"  title="子父级不联动" desc="子父级都可选，且父级作为单独的一个选项，即勾选子级，父级没有半选状态"></demo>
</figure>

### 带确定按钮的下拉
<figure style="display:flex">
    <demo style="flex:1;flex-shrink:0;margin-right:20px;" src="./test/base-radio-confirm.vue" langue="vue"  title="单选"></demo>
    <demo style="flex:1;flex-shrink:0;margin-right:20px;" src="./test/base-check-confirm.vue" langue="vue"  title="多选" ></demo>
    <demo style="flex:1;flex-shrink:0;margin-right:20px;" src="./test/base-search-confirm.vue" langue="vue"  title="搜索" ></demo>
</figure>

### 带插槽的下拉
<demo style="flex:1;flex-shrink:0;margin-right:20px;" src="./test/base-check-slot.vue" langue="vue"  title="带插槽的树"></demo>


## API

### 属性

| 名称     | 类型    | 可选值                                   | 默认值  | 说明                                                       |
| :------- | :------ | :--------------------------------------- | :------ | :--------------------------------------------------------- |
| hasConfirm  | Boolean |true/ false               | false   | 是否支持确认按钮
| searchable  | Boolean |true/ false               | false   | 是否支持搜索功能
| mode  | String |tags/multiple               | multiple   | 选中后回显样式 multiple为个数  tags为标签
| disabled  | Boolean |true/ false               | false   | 是否禁用
| showParentName  | Boolean |true/ false               | true   | 是否显示子父级路径



### 事件

| 名称    | 参数       | 说明         |
| :------ | :--------- | :----------- |
| onChange | (ids:TreeNode[],selectNode:TreeNode) | 选中回调，ids为已选中节点id数组，selectNode为当前选中的节点信息 |

### 方法

| 名称    | 参数       | 说明         |
| :------ | :--------- | :----------- |
| checkAll | true/false | 全选或者取消全选 |
### Slot

| 名称    | 说明             |
| :------ | :--------------- |
| prefix | 节点前缀 |
| suffix | 节点后缀 |
| rowSuffix | 节点行后缀 |
| panelHeader | 下拉框的header                       |
| panelFooter | 下拉框的footer                       |
#### 其余参数参考select和tree组件