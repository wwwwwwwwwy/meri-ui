---
index: 0
text: 穿梭框 Transfer 
componentIndex: 1
sidebarDepth: 2
---
# 穿梭框 Transfer
## 树父子联动

<demo src="./test/linkage.vue" langue="vue"  title="默认树联动" desc="左侧可勾选父级 , 子级也跟着勾选 , 右侧只显示选中的末级数据"></demo>

<demo src="./test/notNull.vue" langue="vue"  title="树联动返回半选状态" desc="右侧显示全部勾选的数据 , 包括父级数据 , 删除父级对应子集数据也删除"></demo>

## 不联动
<demo src="./test/noLinkage.vue" langue="vue"  title="树不联动" desc="左侧树父子级勾选/取消不关联 , 只选中当前操作项"></demo>
## 仅末级可选

<demo src="./test/lastStage.vue" langue="vue"  title="树仅末级可选" desc="左侧树仅可以选择末级数据 , 右侧只显示选中的末级数据"></demo>
## 自定义搜索占位符

<demo src="./test/placeholderSearch.vue" langue="vue"  title="" desc="placeholderSearch属性设置搜索占位符"></demo>
## 右侧选中数量插槽

<demo src="./test/slotSelectedCount.vue" langue="vue"  title="" desc="selectedCount右侧选中数量插槽"></demo>

## 显示完整路径

<demo src="./test/showAllLevels.vue" langue="vue"  title="" desc="showAllLevels设置为false，选中结果中不带父级路径"></demo>

## 虚拟滚动(左侧为虚拟树，右侧为虚拟列表)

<demo src="./test/virtual.vue" langue="vue"  title="" desc="virtual设置为true，开启右侧选中列表虚拟滚动，用于数据量大的情况"></demo>
<demo src="./test/much.vue" langue="vue"  title="" desc="virtual设置为true，开启右侧选中列表虚拟滚动，用于数据量大的情况"></demo>

## 自定义左侧筛选

<demo src="./test/leftAndRightLinkage.vue" langue="vue"  title="左侧树筛选插槽" desc="#leftFilter需要配合leftAndRightLinkage=false使用，否则左侧树筛选时，右侧选中项会同步更新。注意：由于notNull=true(返回半选数据)跟该逻辑有冲突，不支持同时使用"></demo>

## API

### 属性

| 名称     | 类型      | 可选值/示例                                   | 默认值   | 说明                                                       |
| :------- |:--------| :--------------------------------------- |:------| :--------------------------------------------------------- |
| modelValue | Array   |                         | []    | 绑定值，节点id集合 |                                       |
| data     | Array   |                         | []    | 树结构数据  |                                       |
| notNull  | Boolean | true/ false                                   | false | 是否返回半选状态的数据
| linkage  | Boolean | true/ false                             | true  | 是否严格的遵循父子互相关联的做法
| lastStage  | Boolean | true/ false                                  | false | 是否仅末级可选
| placeholderSearch | String  |                                   | '请输入' | 搜索框占位符
| virtual | Boolean |                                   | false | 开启虚拟滚动(左侧为虚拟树，右侧为虚拟列表)，用于数据量大的场景

### slots

| 名称    | 默认    | 说明         |
| :------ |:------| :----------- |
| selectedCount | 已选+数量 |右侧选中数量插槽
| leftFilter |       |左侧筛选插槽，配合leftAndRightLinkage=false使用，注意：由于notNull=true(返回半选数据)跟该逻辑有冲突，不支持同时使用


### 事件

| 名称    | 参数       | 说明         |
| :------ | :--------- | :----------- |
| change | (row:TreeNode,selectNode: TreeNode[]) | 勾选/删除内容回调 <br> row : 当前操作的数据<br>selectNode : 操作后选中的数据 |
| clear  | e:Event | 点击右上角清空按钮 | 