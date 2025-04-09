---
index: 0
text: 级联选择 Cascader
componentIndex: 1
sidebarDepth: 2
---

# 级联选择器 Cascader

## 单选级联

<demo src="./test/cascader.vue" langue="vue"  title="单选级联选择" desc="v-model 的值为当前被选中的 item 的 id 属性值">
</demo>

<demo src="./test/disabled.vue" langue="vue"  title="禁用" desc="通过disabled设置禁用属性">
</demo>

<demo src="./test/trigger.vue" langue="vue"  title="触发方式" desc="支持click和hover两种触发方式">
</demo>

<demo src="./test/clearable.vue" langue="vue"  title="关闭清空" desc="通过clearable为false设置是否允许清空选中项">
</demo>

<demo src="./test/showAllLevels.vue" langue="vue"  title="选中结果只显示最后一级" desc="通过showAllLevels为false设置选中项只显示最后一级的标签，而不是选中项所在的完整路径">
</demo>

## 多选级联

<demo src="./test/multiple.vue" langue="vue"  title="多种回显风格" desc="设置multiple属性开启多选模式">
</demo>

## 配置支持搜索

<demo src="./test/filterable.vue" langue="vue"  title="是否支持搜索" desc="通过filterable为true支持搜索">
</demo>

## 自定义宽度

<demo src="./test/width.vue" langue="vue"  title="自定义宽度" desc="通过width设置选择框宽度">
</demo>

## 自定义分隔符

<demo src="./test/separator.vue" langue="vue"  title="自定义分隔符" desc="通过rangeSeparator设置选中结果分隔符">
</demo>

## 子父级不联动

<demo src="./test/checkStrictly.vue" langue="vue"  title="子父级不联动" desc="设置checkStrictly属性为true，可取消子父级联动，从而达到选择任意一级">
</demo>

## 仅末级显示复选框（多选）

<demo src="./test/lastStage.vue" langue="vue"  title="仅末级显示复选框" desc="设置lastStage属性为true，设置仅仅末级显示复选框">
</demo>

## 自定义节点右侧标签

<demo src="./test/label.vue" langue="vue"  title="自定义右侧显示内容" desc="设置数据项label对象来设置右侧显示内容，label.style自定义样式">
</demo>

## 简易样式

<demo src="./test/simple.vue" langue="vue"  title="开启简易样式" desc="仅样式不同，其它交互和普通类型一致">
</demo>

## 懒加载

<demo src="./test/load.vue" langue="vue"  title="懒加载" desc="">
</demo>

## 多选加确认按钮
<demo src="./test/hasConfirm.vue" langue="vue"  title="确认按钮" desc="">
</demo>

## 自定义触发器
<demo src="./test/customTrigger.vue" langue="vue"  title="自定义触发器" desc="">
</demo>

## API

### Attributes

| 名称                            | 类型            | 可选值         | 默认值                          | 说明                                                                                                              |
|-------------------------------|---------------|-------------|------------------------------|-----------------------------------------------------------------------------------------------------------------|
| modelValue/v-model            | string/string[] | --          | ''/[]                        | 绑定值, 单选是字符串, 多选是字符串数组                                                                                           |
| options                       | Item[]        | --          | []                           | 下拉列表选项数组, item 类型`{id:string,name:string}`                                                                      |
| disabled                      | boolean       | --          | false                        | 禁用整个组件                                                                                                          |
| caption                       | string        | --          | ''                           | 前置标签                                                                                                            |
| clearable                     | boolean       | --          | true                         | 是否可以清空                                                                                                          |
| filterable                    | boolean       | --          | false                        | 是否支持搜索                                                                                                          |
| multiple                      | boolean       | --          | false                        | 是否多选                                                                                                            |
| showSelectCount               | boolean       | true/false  | false                        | 仅开启多选有效,是否仅仅显示选中数量，默认显示tag                                                                                      |
| placeholder                   | string        | --          | '请选择'&#124; '搜索或选择'          | <br />                                                                                                          |
| maxTagCount(新规范已废弃)           | number        | --          | 1                            | 最多显示多少个，默认显示一个, tag 剩余的显示+n ，0 表示全部展开                                                                           |
| trigger                       | string        | click/hover | click                        | 触发方式                                                                                                            |
| popoverClass                  | string        | --          | ''                           | 设置下拉框的class                                                                                                     |
| rangeSeparator                | string        | --          | ' / '                        | 选中结果连接符                                                                                                         |
| width                         | number/string | 数字/auto    | 240                          | 自定义选择框宽度(下拉看板每一层级的宽度为该宽度的一半、且最小宽为120px)                                                                         |
| maxWidth               | number                    | --                                                                          | 360                         | 设置触发器中选中值部分的最大宽度, 此属性需配合 width='auto'来使用                                                                        |
| lastStage                     | boolean       | --          | false                        | 设置lastStage属性为true，设置仅仅末级显示复选框                                                                                  |
| checkStrictly                 | boolean       | --          | false                        | 设置checkStrictly属性为true，可取消子父级联动，从而达到选择任意一级                                                                      |
| valueKey                      | string        | --          | id                           | 属性自定义数据字段                                                                                                       |
| labelKey                      | string        | --          | name                         | 属性自定义数据字段                                                                                                       |
| childrenKey                   | string        | --          | children                     | 属性自定义数据字段                                                                                                       |
| multipleTagsMaxHeight(新规范已废弃) | number        | --          | 0                            | 多选tags最大高度，超出出现滚动条，默认高度自动撑开                                                                                     |
| dropPanelSingleWidth          | number        | --          | 0                            | 下拉看板每一层级的宽度，默认为width的一半，width=auto时为120px，hasConfirm=true时最小宽度为165px                                            |
| placeholderStyle              | object        | --          | "{color: 'var(--gray-400)'}" | 自定义placeholder样式（目前仅支持自定义color）                                                                                 |
| teleportTo                    | string,object | --          | body                         | 下拉看板渲染到指定元素下                                                                                                    |
| simpleStyle                   | boolean       | --          | false                        | 开启简易样式                                                                                                          |
| loadData                      | function      | --          | --                           | 懒加载（与filterable不可同时使用）                                                                                          |
| popoverAttrs                  | PopoverProps  | {}          | --                           | popover组件的属性 属性参考 [Popover props](https://dev.meos.center/meri-plus/packages/components/popover/#popover-props) |
| hasConfirm                    | boolean       | false       | --                           | 多选添加取消、确认按钮                                                                                                     |
| loading                       | boolean       | false       | --                           | 数据为空时，是否显示loading动画                                                                                             |
| autoClearSearch        | boolean                   | --                                                                          | true                        | 失去焦点后自动清空筛选                                                                                       |
| tipsTagHandleName      | (name,index,items) => any | --                                                                          | undefined                   | 自定义 select 多选 tips 中的 tag 文案                                                                        |

### Events

| 名称                | 回调参数                           | 说明                        |
|-------------------|--------------------------------|---------------------------|
| change            | (value: string&#124; string[]) | 绑定值变化时触发                  |
| removeTag(新规范已移除) | (value: Item)                  | tag 的移除事件, 返回被移除的 Item 对象 |
| clear             | --                             | clear 事件                  |
| blur              | --                             | blur 事件                   |
| focus             | --                             | focus 事件                  |

### Function

| 方法名   | 说明                   | 参数 |
|-------|----------------------|----|
| focus | 使选择器的输入框获取焦点, 并打开下拉框 | -  |
| blur  | 使选择器的输入框失去焦点, 并隐藏下拉框 | -  |
