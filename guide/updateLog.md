### 更新指南

Meri Plus 遵循 [Semver](https://semver.org/lang/zh-CN/) 语义化版本规范。

### 发布节奏

-   修订版本号：每周末会进行日常 bugfix 更新。（如果有紧急的 bugfix，则任何时候都可发布）
-   次版本号：每月发布一个带有新特性的向下兼容的版本。
-   主版本号：含有破坏性更新和新特性，不在发布周期内。

### 4.1.18
- 组件[ImageUpload] 图片预览工具栏新增左旋转、右旋转功能
- 依赖[meri-icon] 升级至 1.5.5，使用图片旋转图标

### 4.1.11
- 组件[DataPicker]修复range类型在第二看板上选择下个看板数据时开始、结束时间颠倒问题
- 组件[Table] 修复点击设置列后，滚动Table,设置列的弹窗没有跟随滚动

### 4.1.10
- 组件[DataPicker]新增toggleRange属性，可切换时间点、时间段

### 4.1.9
-  组件[tree][treeSelect]搜索修改为不区分大小写

修改日期组件选择周多选，选择第一个面板中下月的数据返回值问题

### 4.1.8
-   组件[Tabs] 解决初始化选中tab没在可视区;解决通过js更改v-model 值后再点击上一次选中tab不会触发change事件；页签class名m-tabs-scroll的div默认宽度为100%
-   组件[Modal] 修改默认最大高度10%为8%

### 4.1.3
-   组件[Tabs] 解决change事件执行两次的问题；Tabs滚动时点击在可视区域内的内容时禁止滚动

### 4.1.2
-   组件[Tabs] 还原度修改

### 4.1.1
-   组件[loading] 添加zIndex属性到Loading组件，支持自定义层级

### 4.1.0
-   组件[inputNum] Message 新增实例，提供当前实例销毁方法
-   组件[Tab ] 左右滚动的按钮修改为下拉菜单
-   组件[inputNum] 组件交互优化
-   组件[DataPicker] 修改日期点击错误的问题
-   组件[Table] 注释图标修改，树形菜单二级以下的叶子节点变色
-   组件[FileUpload] 文件上传组件交互样式优化

### 4.0.23
-   组件[inputNum] 新增数字输入框
-   组件[Radio] 默认大小由16 变更为 14
-   组件[DatePicker] 多选周的情况下，选择第一个面板中下个月的数据，返回值异常的问题

### 4.0.22
-   组件[treeSelect] 修改单选树是选择父级的情况

### 4.0.21
-   组件[treeSelect] 修改不联动时treeSelect 设置不返回父级时的问题

### 4.0.20
-   组件[treeSelect] 修改 设置 returnParentNode，change 事件 不生效的问题

### 4.0.19
-   组件[treeSelect] 修改 设置 returnParentNode，change 事件 不生效的问题

### 4.0.18
-   组件[侧边栏 Sidebar] 修改收起的时候从v-if 修改为v-show

### 4.0.17
-   组件[Search]修复自定义建议tips问题
-   组件[treeSelect] 修改v-model 设置 returnParentNode 不生效的问题

### 4.0.16
-   组件[日期 DatePicker]showTypeSwitch=true时，切换日期类型确定按钮禁用
### 4.0.15
-   组件[树选择器 TreeSelect] 修改父子级联动的时候父级id获取不到的问题
### 4.0.14

-   组件[搜索 Search]修复动态placeholder问题,增加popoverAttrs
-   组件[日期 DatePicker]调整看板内部切换日期类型时，tab宽度

### 4.0.13

-   组件[树选择器 TreeSelect] 修改 loading 状态不生效的问题
-   组件中用到的 teleport 组件添加项目样式类，设计组件如下
    -   [ 侧弹窗 drawer ]
    -   [ 新手指导 Guide ]
    -   [ 上传图片 imageUpload ]
    -   [ 消息弹出框MessageBox ]
    -   [ 对话框 Modal ]
    -   [ 提示说明Tips ]
    -   [ 气泡确认框 Popover ]
    -   [ 搜索 Search ]
    -   [ 选择器 Select]
    -   [ 选择器 Select]
    -   [ 表格 Table]

```
import { setTeleportScopeClass } from "meri-plus"

setTeleportScopeClass('meri-plus-docs');
app.use(meri);
```

### 4.0.12

-   组件[日期 DatePicker]修复无 scopeDisabledTipsText 属性时，年月选择禁用 tips 显示错误问题

### 4.0.11

-   组件[日期 DatePicker]type="daterange"修复月份左右切换按钮禁用逻辑错误问题

### 4.0.10

-   组件[树选择器 TreeSelect]修改 TreeSelect 对外暴露的事件，兼容历史暴露的方法

### 4.0.9

-   组件[日期 DatePicker]新增 typeSwitchSelected 属性；新增 typeSwitchChange 方法
-   组件[数字输入框 InputNumber]新增 AutoFill 属性，来控制是否自动补 0，默认为 true

### 4.0.7

-   组件[级联选择 Cascader]兼容 teleportTo 属性
-   组件[选择器 Select]新增 beforeConfirm 配置
-   组件[树 Tree]修复搜索列表 hover 显示问题；修复已选项赋值未展开问题
-   组件[日期 DatePicker] 新增 type=week|weekrange 类型选择；新增看板内可切换日期类型功能
-   组件[页签 Tabs] 修复页签在窗口缩放时滚动左右按钮不消失的问题

### 4.0.5

-   指令[v-ellipsis] fix: 修复 v-ellipsis 使用 title 会显示系统自带的 title 提示
-   组件[级联选择 Cascader]兼容 teleportTo 属性

### 4.0.4

-   组件[表格 Table] 修改 checkDisableTip 的弹窗样式，去掉箭头，theme 修改为 darkTransparent

### 4.0.3

-   组件[树选择器 TreeSelect]配置全选兼容 hideCheckbox 为 true 的情况

### 4.0.2

-   组件[树选择器 TreeSelect] 修复 v-model 改变全选状态同步问题

### 更新日志

### 4.0.1

-   组件[树选择器 TreeSelect] 修复 searchAsTree 配置下全选功能问题

### 3.3.56

-   组件[开关 Switch] 修改类型宽高计算方式
-   组件[滚动条 Scrollbar] 修改滚动容器更新时机

#### 3.3.55

-   组件[树选择器 TreeSelect]暂无内容使用树组件内部的空面板
-   组件[时间选择 TimePicker]去掉内联默认宽度

#### 3.3.54

-   组件[级联选择 Cascader]新增全选功能(hasCheckAll=false);修复 selectHeader 相关属性变更不生效问题；
-   组件[树选择器 TreeSelect][选择器 Select]修复搜索面板状态下的全选按钮;添加全选按钮禁用状态

#### 3.3.53

-   组件[树选择器 TreeSelect][选择器 Select]滚动时收起面板

#### 3.3.52

-   组件[日期 DatePicker]修复无 scopeDisabledTipsText 属性时，tips 显示错误问题

#### 3.3.51

-   组件[表格 Table]扩展 三个属性 checkDisableTip、onlyShowText、disableSelectAllText 用于控制表格的复选框 disable 时
    hover 的提示文字，修复设置弹窗中全选按钮，会将 设置 onlyShow 的列也取消选中的问题
-   组件[日期 DatePicker]新增年、月份切换到边界时禁用逻辑

#### 3.3.50

-   组件【TimePicker】 增加了两种禁用文案粗入参\*\*
-   组件[树选择器 TreeSelect][选择器 Select] 全选和确认配置改为默认 false\*\*

#### 3.3.49

-   组件[提示说明 Popover] 修改自定义 manually 时不触发 scroll 事件问题

#### 3.3.48

-   组件[表格 Table]扩展 三个属性 checkDisableTip、onlyShowText、disableSelectAllText 用于控制表格的复选框 disable 时
    hover 的提示文字
-   组件[日期 DatePicker]新增年、月份切换到边界时禁用逻辑
-   组件[提示说明 Popover] 抛出 scroll 事件

#### 3.3.47

-   组件[日期 DatePicker]新增 scope 范围外的年月选择、左右切换禁用规则及文案、修改弹出动画
-   组件[级联选择 Cascader]修复无边框模式下 width 不生效问题；修改无数据时文案、修改弹出动画
-   组件[时间选择 TimePicker]扩充 width 属性，修复内部按钮样式

#### 3.3.46

-   组件[日期 DatePicker]年、月选择下拉框改为 size=auto
-   组件[树选择器 TreeSelect][选择器 Select]全选同确定配置拆分;处理数据回显问题;多选情况下默认开启确定配置;新增了自定义
    触发器的下拉面板宽度随动
-   组件[选择器 SelectHeader]面板展开时自定义触发器保持激活状态;
-   组件[表格 Table] 修改列设置弹窗中固定列不显示拖拽的占位问题
-   组件[文件上传 Upload] 修改文件上传为并行，调整每个文件的间距,修改进度条背景颜色

#### 3.3.45

-   组件[级联选择 Cascader]修复 width=auto 时，暂无数据样式；修复手动清空选中值时，触发器回显未清空问题

#### 3.3.44

-   组件[提示说明 Popover] 修改交互，滚动自动隐藏组件(支持 hover， click)
-   组件[树选择器 TreeSelect][选择器 Select]修改容器内下边距;修复树选择单选下回显问题
-   组件[级联选择 Cascader]修复 clear 事件未触发问题

#### 3.3.43

-   组件[文件上传 Upload]修改监听 props 的方式，添加 deep

#### 3.3.42

-   组件[面包屑 Breadcremb] 面包屑支持宽度自适应
-   组件[日期 DatePicker] 新增 confirmBtnText、cancelBtnText 属性，可自定义确定、取消按钮文案
-   组件[选择器 Select][树选择器 TreeSelect] 支持带确认面板全选功能;默认下拉面板自适应宽度
-   组件[选择器 SelectHeader] 修复设置 maxWidth 的情况下回显问题
-   组件[级联选择 Cascader] 触发器修改为使用 selectHeader 组件
-   组件[对话框 Modal]修改二次确认弹框弹出动画

#### 3.3.41

-   组件[表格 Table] 修改 修改拖拽的边界问题

#### 3.3.40

-   组件[表格 Table] 修改 多层级树形表头，设置列时展开收起的不生效的问题

#### 3.3.39

-   组件[表格 Table] 修改 fixed 设置为 left / right 后仍参与拖拽的问题

#### 3.3.38

-   组件[表格 Table] 修改拖拽样式

#### 3.3.37

-   组件[选择器 SelectHeader] 处理+N 标签禁用样式;去除 tags 的 close 图标，兼容老代码
-   组件[日期 DatePicker] 修复 type=dateTime 类型 scopeDisabledTipsText 属性不生效问题；修复 type=datetimerange 有
    stepH/stepM/stepS 设置时选择时间报错问题
-   组件[表格 Table] 扩展 settingAllExpand 默认值未 true 的问题

#### 3.3.36

-   组件[按钮 Button] 修改大小为 small 类型为 primary/default 最小宽度为 64px
-   组件[树 Tree] 修复异步数据空白问题
-   组件[表格 Table] 扩展 settingAllExpand 属性用于控制列设置看板中显示全选复选框,扩展
    settingConfirmText,settingCancelText 两个字段设置列设置弹窗中确定取消的文本

#### 3.3.35

-   组件[Search]组件暴露方法 searchHide 用于手动失去焦点，并且收起下拉面板
-   组件[树 Tree ]组件修复搜索不显示问题
-   组件[选择器 SelectHeader] 修复 label 存在情况下显示 tags 问题
-   组件[表格 Table] 修改表格数据为空时，列配置弹窗高度无法计算的问题

#### 3.3.34

-   组件[日期 DatePicker] 新增 disabledTipsText 属性设置整个组件禁用时的提示文案；新增 scopeDisabledTipsText 属性设置
    scope 之外禁用节点的提示文案

#### 3.3.33

-   组件[弹窗 Popconfirm] 扩展 cancel confirm 方法

#### 3.3.32

-   组件[树 Tree] 虚拟树容器替换为 scrollbar
-   组件[选择器 SelectHeader] 选择器废弃 maxTagCount 配置，自动计算显示数量;处理 tips 样式
-   组件[树选择器 TreeSelect][选择器 Select] 处理 remove 事件触发时机
-   组件[按钮 Button] 修改小图标内边距；增加右侧图标配置

#### 3.3.31

-   组件[日期 DatePicker] 新增 panelDefaultDate、startPanelDefaultDate、endPanelDefaultDate 属性，设置看板的默认选中年（
    月）
-   组件[面包屑 Breadcrumb] 更改超出 itemNum 显示交互；宽度可配；修改弹出框样式

#### 3.3.30

-   组件[面包屑 Breadcrumb] 解决移出隐藏鼠标悬浮后无 tips 的问题,中间 item 超过显示省略号，下拉框改为 popover

#### 3.3.29

-   组件[面包屑 Breadcrumb] 解决动态添加面包屑数据 itemNum 不生效问题

#### 3.3.28

-   组件[级联选择 Cascader] 新增暂无数据时 loading 状态

#### 3.3.27

-   组件[表格 Table] 列设置 Column 扩展 textNotEllipsis 字段，用于设置表格体内部文字的超出不隐藏
-   组件[表格 Table] 调整表格每列内容文字的行高和上线 padding 值

#### 3.3.26

-   组件[侧弹窗 Sidebar] 鼠标移入弹窗，显示展开收起按钮
-   组件[表格 Table] 列设置弹窗扩展 reset 事件

#### 3.3.24

-   组件[日期 DatePicker] 隐藏年份类型（yearSelectHide=true）bug 修复
-   组件[输入框 Input] 修改设置 maxlength 之后 errorText 不显示的问题

#### 3.3.23

-   组件[级联选择 Cascader] 修复点击 tags，下拉框不显示问题
-   组件[日期 DatePicker] 修复 simple 类型 disabled 样式错误问题
-   组件[搜索 Search] 优化清空和回车 icon 显示逻辑
-   组件[级联选择 Cascader] 新增自定义触发器

#### 3.3.22

-   组件[选择器 Select] 修复较小宽度下回显数据换行问题
-   组件[树 Tree] 修复虚拟树在树形搜索后的节点状态；修复虚拟树在树形搜索状态下的节点样式

#### 3.3.21

-   组件[对话框 Modal] 修复 footer 属性在 type 类型为 deafult 或者 full 时，false 不展示底部操作按钮
-   组件[选择器 Select] 带确认/取消类型，新增 confirmBtnDisabled 属性，hasConfirmChekedChange 事件
-   组件[级联选择 Cascader] 修复小屏幕下，数据换行问题
-   组件[表格 Table] 修改表格开启竖线的情况下，左右滑动内容，阴影显示的时候相关的竖线消失

#### 3.3.18

-   组件[表格 Table] Tooltips 弹窗在监听浏览器窗口变化的过程中 zIndex 会自增
-   组件[表格 Table] 修改表格开启竖线的情况下，左右滑动内容，左侧边线丢失的问题
-   组件[页签 Tabs] 修复 segment 状态下 tabs 高度错误问题

#### 3.3.17

-   组件[锚点 Anchor] 组件选项变更位置没对应上
-   组件[树 Tree]修复虚拟树情况下搜索值清空没有重置节点展开状态的问题

#### 3.3.15

-   组件[选择器 Select] 降低 option 样式权重，解决 option 样式冲突问题
-   组件[选择器 TreeSelect] 自定义插槽 nodeSlot 添加超出隐藏样式

#### 3.3.14

-   组件[侧边栏 Sidebar] 修改侧边栏高度 100vh 修改为 100%

#### 3.3.13

-   组件[表格 Table] 修改树形表格第一级对齐的问题（第一行没有子级，其他行有子级，没有预留下拉按钮位置）
-   组件[表格 Table] 修改表头 Tip 图标 hover 效果修改为 hover 背景颜色改变加圆角
-   组件[表格 Table] 修改表格列设置面板高度，滚动条样式

#### 3.3.12

-   组件[级联选择 Cascader] 选中项显示在看板中间功能 bug 修复

#### 3.3.11

-   组件[选择器 Select] 修复 option 空插槽问题

#### 3.3.10

-   组件[选择器 Select] 新增节点自定义插槽 nodeSlot
-   组件[树选择器 TreeSelect] 修复虚拟树节点初始化展开状态;修复搜索结果树型展示时节点交互问题

#### 3.3.8

-   组件[日期 DatePicker] 修改整体禁用样式
-   组件[级联选择 Cascader] 新增选中项显示在看板中间功能
-   组件[表格 Table] 修改表格复选框失效的问题

#### 3.3.7

-   组件[表格 Table] 修改树形表格对齐的逻辑，修复 2 级节点，部分有展开收起，部分没有展开收起文字没有对齐的问题

#### 3.3.6

-   组件[表格 Table] 1.修改设置列的交互方式，新增取消确定按钮的回调事件

#### 3.3.5

-   组件[表格 Table] 1.修改设置列的交互方式，新增重置取消确定按钮，可针对选中状态排序进行取消重置

#### 3.3.4

-   组件[消息弹出框 MessageBox] 新增 state 属性 loading

#### 3.3.3

-   组件[表格 Table] 修改树形表格缩进规则

#### 3.3.2

-   组件[日期 DatePicker]range 类型新增底部操作插槽(footerOperate)；新增手动修改看板开始、结束时间事件
-   组件[表格 Table] 表格新增 allExpand 属性用于控制树形表格全部展开收起

#### 3.3.1

-   组件[下拉菜单 Dropdown] 样式修改

#### 3.3.0

-   组件[搜索 Search]修改动态 disabled 问题
-   组件[树 Tree]修复暂无内容最小高度问题
-   组件[树选择 TreeSelect]修复 confirm 事件中未返回父级 id 问题

#### 3.2.131

-   组件[日期 DatePicker]修改禁用样式
-   指令[v-ellipsis] 修复 v-ellipsis 移除时不判断是否超出,直接关闭 popover

#### 3.2.130

-   组件[树 Tree][树选择 TreeSelect] 初始化时节点属性处理；树组件添加 searchSlot 插槽用以自定义搜索结果；树选择暴露
    focus 方法；树节点色值修复
-   指令[v-ellipsis] vEllipsis 添加销毁取消监听

#### 3.2.128

-   组件[树 Tree][树选择 TreeSelect] 初始化时节点属性处理；树组件添加 searchSlot 插槽用以自定义搜索结果；树选择暴露
    focus 方法；树节点色值修复

#### 3.2.127

-   [级联选择 Cascader]多选新增 hasConfirm 属性（是否有确认、取消按钮）

#### 3.2.125

-   组件[穿梭框 Transfer]修改样式问题
-   组件[日期 DatePicker][级联选择 Cascader]暴露 blur 方法，用于隐藏下拉看板
-   组件[选择器 Search]去掉输入字数限制
-   组件[日期 DatePicker]新增 confirmBtnAttr 属性
-   组件[树 Tree]处理虚拟树禁用属性兼容

#### 3.2.123

-   组件[树 Tree][选择器 Select] 修复了部分性能问题及 vue3 新版本适配问题

#### 3.2.122

-   组件[折叠面板 Collapse] 样式修改

#### 3.2.121

-   组件[选择器 Search]增加输入字数限制，增加双向绑定值
-   组件[标签 Tag] 修复 icon 插槽不生效问题
-   组件[折叠面板 Collapse] 新增 iconPosition，hoverStyle 属性

#### 3.2.120

-   组件[选择器 Select] 修改 selectHeader 的 tips 默认在 appendTo="body"

#### 3.2.119

-   组件[折叠面板 Collapse] 新增

#### 3.2.118

-   指令[v-ellipsis] 销毁时隐藏

#### 3.2.117

-   组件[虚拟列表 VirtualList] 新增

#### 3.2.116

-   组件[选择器 Select] 新增 clickOutSideIgnore 属性

#### 3.2.115

-   组件[按钮 Button] 修复带图标的按钮占位异常问题
-   组件[穿梭框 Transfer] 优化大数据量卡顿问题
-   组件[日期 DatePicker]新增 forbidPanelHide 属性

#### 3.2.114

-   组件[输入框 Input]修复样式隔离问题
-   组件[穿梭框 Transfer]修复手动清空选中数据不生效问题
-   组件[按钮 Button] 修复 loading 按钮与同排带文本按钮占位上下不一致的问题
-   组件[日期 DatePicker]新增 beforeConfirmClick 属性

#### 3.2.113

-   组件[输入框 Input]修复样式隔离问题

#### 3.2.111

-   组件[输入框 Input]兼容浏览器缩放 disabled 问题

#### 3.2.110

-   组件[日期 DatePicker]兼容 safari 浏览器

#### 3.2.109

-   组件[输入框 Input]兼容浏览器缩放问题
-   组件[表格 Table] 表头列修改自定义图标

#### 3.2.108

-   组件[穿梭框 Transfer]新增左侧筛选插槽（leftFilter）
-   组件[日期 DatePicker]新增 width='auto'样式

#### 3.2.107

-   组件[树 Tree] [选择器 Select] SelectHeader 修改元素引用;树组件修复元素行点击事件;
-   组件[对话框 Modal] 默认弹框类型 topY 的默认值调整为 5%
-   组件[级联选择 Cascader] 修复未选中数据下拉框显示会触发 clear 事件;修复手动清空 modelValue 回显数据未清空
-   组件[穿梭框 Transfer] 修复左侧筛选树不生效问题

#### 3.2.106

-   组件[表格 Table] 修改树形表格缩进的宽度由 48px 修改 24px

#### 3.2.105

-   组件[对话框 Modal] 修复弹框嵌套属性变动导致弹框层级错位问题
-   组件[日期 DatePicker] 修复 yearSelectHide=true 时，1 月份选择上个看板日期显示错误问题
-   组件[级联选择 Cascader] 修复多选时，placeholderStyle 不生效问题
-   组件[页签 Tabs] 修复徽标样式
-   组件[表格 Table] 修改树形表格缩进的宽度由 48px 修改 24px
-   组件[表格 Table] 修改表格是设置表头单元格，在有固定右侧列时候，不显示阴影，修改为显示分隔线

#### 3.2.103

-   组件[横幅 Banner] 增加 message 插槽

#### 3.2.102

-   组件[日期 DatePicker] 修复 yearSelectHide=true 时，月份切换 bug/选择 2 月 29 号回显错误问题
-   组件[对话框 Modal] 新增 maxWidth 属性
-   组件[树 Tree] [选择器 Select] [树选择器 TreeSelect] 搜索忽略大小写;搜索结果展示不过滤禁用节点

#### 3.2.100

-   组件[数字输入框 InputNumber]修复字符串数值
-   组件[日期 DatePicker] type=datetime 类型完善 format 功能

#### 3.2.99

-   组件[对话框 Modal] 修改每次弹窗渲染的时候自增其 z-index

#### 3.2.98

-   组件[树 Tree] 兼容节点 label 属性为空时搜索报错问题
-   组件[数字输入框 InputNumber]修复特殊数值四合五入情况
-   组件[日期 DatePicker] 完善 yearSelectHide=true 隐藏年份选择面板功能；修复 datetimerange 类型 scope 错误问题

#### 3.2.96

-   组件[树 Tree] 兼容节点 label 属性为空时搜索报错问题
-   组件[侧边栏 Sidebar] 新增侧边栏组件

#### 3.2.94

-   组件[表格 Table] 修改表格选择竖线的时候数据量少时，左侧会多出线

#### 3.2.93

-   组件[输入框 Input]修改下拉模式样式;
-   组件[复选框 Radio]修改禁用样式;

#### 3.2.92

-   组件[日期 DatePicker] 修复 type=datetimerange&&timePicker={format:'h'}时，时间格式回显错误 bug
-   组件[页签 Tabs] 抛出 setBarStyle 方法

#### 3.2.91

-   组件[对话框 Modal] 修改头部，底部间距
-   组件[树 Tree] 修复懒加载+仅末级可选情况的交互判断

#### 3.2.90

-   组件[表格 Table] 表头设置样式优化
-   组件[表格 Table] 固定列不参与拖动，拖动不可拖拽到固定列相关
-   组件[面包屑 Breadcrumb] 新增单个节点自定义样式
-   组件[日期 DatePicker] 修复嵌套在 popover 中，点击空白处组件不会收起问题

#### 3.2.88

-   组件[级联选择 Cascader] 修复任意一级可选时搜索结果只能展示末级问题
-   组件[表格 Table] 扩展 Table 表格组件 mergeMethod 方法，新增 isCheckBox 入参来区分第一列和复选框

#### 3.2.87

-   组件[选择器 Select] 修复初次搜索情况下 scrollBar 不显示的问题;面板展开时 tips 隐藏处理

#### 3.2.86

-   组件[选择器 Select] 面板展开时 tips 取消显示

#### 3.2.85

-   组件[选择器 Select] OptionGroup 的 options 属性问题处理

#### 3.2.84

-   组件[穿梭框 Transfer] 修复 change 事件返回值属性丢失问题

#### 3.2.83

-   组件[选择器 Select] 修复 tips 显示异常问题

#### 3.2.82

-   组件[日期 DatePicker] type="year"禁用提示修改为 enterable={false}
-   组件[树 Tree] [树选择 TreeSelect]修复开启虚拟渲染 dom 重建时，节点展开状态异常的问题
-   组件[选择器 Select] OptionGroup 添加属性 options，该数组为空时 当前分组不展示

#### 3.2.81

-   组件[级联选择 Cascader] 修复单选 tips 不消失问题;多选 change 新增第三个回调参数([选中项].value)

#### 3.2.80

-   组件[日期 DatePicker] type="datetimerange"修复选择同一边界天时，scope 不生效问题
-   组件[级联选择 Cascader] 还原度 bug 修复、多选搜索 bug 修复
-   组件[对话框 Modal] 修改垂直居中弹窗动画的初始位置

#### 3.2.79

-   组件[日期 DatePicker] type="year"修复 scope 不生效问题
-   组件[全局消息 Message] 增加 defaultPadding 设置右侧间距
-   组件[文件上传 FileUpload] 文件加载添加 target = '\_blank'

#### 3.2.77

-   组件[级联选择 Cascader] 修复 tips 不消失问题，搜索结果添加最大高度
-   组件[日期 DatePicker] type="year"新增 sigleDisabledDate、sigleDisabledDateTips 属性

#### 3.2.76

-   组件[Tree ] 自定义节点支持关键字搜索渲染
-   组件[级联选择 Cascader] 修复异步赋值不生效问题
-   组件[表单 Form] 添加 scrollToField 方法，修复 scrollToError 不生效问题

#### 3.2.74

-   组件[Loading ] 修复 v-loading 下 loadTextOptions 参数无法传递的问题

#### 3.2.72

-   组件[Select ] 修复 select 透传 popover 属性兼容问题

#### 3.2.70

-   组件[级联选择 Cascader] 触发器背景色设置为#fff
-   组件[表格 Input]新增 tips 限制宽高;

#### 3.2.69

-   组件[对话框 Modal]修改 height 属性，支持定义百分比高度;
-   组件[表格 Table]修改 cellStyleFn 渲染的 DOM;
-   组件[表格 Table]新增 tableSetChange 回调，用于返回表格头部修改后值的保存;
-   组件[表格 Input]新增 tips 限制宽高;

#### 3.2.68

-   组件[选择器 Select]修复 teleport 属性;修复 zIndex 手动赋值;
-   组件[树选择 TreeSelect] 兼容老版本初始化 change 特性;支持懒加载;仅末季可选情况下非末级节点颜色默认为 grey/600;

#### 3.2.63

-   组件[选择器 Select]兼容 popoverClass 属性
-   组件[级联选择 Cascader]兼容 popoverClass 属性
-   组件[输入框 Input]兼容异常默认值

#### 3.2.62

-   组件[级联选择 Cascader] 新增多选末级节点点击整行选中、修复多选结果 popover 丢失问题、修复 id、class 等原生属性无法绑
    定问题
-   组件[树选择器 TreeSelect] 修复搜索值空格的问题
-   组件[选择器 Select][树选择 TreeSelect] 修复多选结果 popover 丢失问题、修复 id、class 等原生属性无法绑定问题
-   组件[日期 DatePicker] 修复 id、class 等原生属性无法绑定问题、修复 singlePanel 未 true 时，无法限制只能选择当前看板数
    据问题
-   组件[树 Tree] 多选、仅末级节点可选、末级节点，调整距离左侧间距（复选框和父级节点文字对齐）

#### 3.2.61

-   组件[选择器 Select][树选择 TreeSelect] 将下拉框改为 Popover 组件 bug 修复

#### 3.2.57

-   组件[穿梭框 Transfer] 右侧虚拟加载解决异步加载数据慢的问题
-   组件[选择器 Select][树选择 TreeSelect] 将下拉框改为 Popover 组件

#### 3.2.54

-   组件[全局消息 Message] 更改显示关闭按钮默认值，支持仅传递标题
-   组件[级联选择 Cascader] 新增懒加载功能
-   组件[日期 DatePicker] type="datetimerange"完善 scope 功能
-   组件[页签 Tabs]新增 scrollPosition 参数,Tab 较多的时候，选中滑块滚动最终停留的位置,默认 start,可选 end。

#### 3.2.53

-   组件[对话框 Modal]修复默认的 maxHeight

#### 3.2.52

-   组件[搜索 Search] 扩展 clear 事件回调参数，区分是内部触发还是手动清空时候触发

#### 3.2.51

-   组件[日期 DatePicker] 新增 singlePanel 属性，控制范围类型是否仅显示单个看板（用于不允许跨年、跨月的情况）

#### 3.2.50

-   组件[对话框 Modal]修改属性 align-center 默认为 true
-   组件[对话框 Transfer] 新增 virtual 属性，用于控制右侧选中列表是否开启虚拟滚动
-   组件[级联选择 Cascader] 将下拉框改为 Popover 组件
-   组件[选择器 SelectCreate] 添加 autoCreateOption 属性

#### 3.2.49

-   组件[日期 DatePicker]修改当前天样式
-   组件[树 Tree]搜索列表 key 修改，处理视图未更新的情况

#### 3.2.47

-   组件[对话框 Modal] 修改 modal 中 topY 传值类型修改造成的 bug
-   组件[提示说明 Popover] 优化嵌套元素位置判定规则

#### 3.2.46

-   组件[提示说明 Popover] 修改 z-index 自定义不生效问题

#### 3.2.45

-   组件[级联选择器 Cascader]新增暂无数据样式、还原度问题修复
-   组件[日期 DatePicker]修改 caption 文案颜色
-   组件[对话框 Modal] 修改居中弹框内容自适应，不传参数 topY 则默认距离顶部最大为 10% 修复底部阴影
-   系统：整体加载时重复加载组件报错的问题
-   组件[对话框 Modal] inject(PopoverKey) 获取不到默认报警的问题

#### 3.2.42

-   组件[树 Tree]处理 3.2.24 以来的数据响应问题，新增特殊场景适用的配置 dataAutoSelect

#### 3.2.41

-   组件[提示说明 Popover] 修改 popover 手动模式下不应该进入 enter，优化 popover 显示逻辑
-   组件[对话框 Modal] 修改 modal 自适应高度，全屏弹框内容区域左右 padding 间距，modal 最小高度

#### 3.2.40

-   组件[对话框 Modal]修改 topY 属性支持百分比参数，居中弹框传入 topY 高度自适应
-   组件[滚动条 Scrollbar] 新增横向滚动条 tip 提示
-   组件[提示说明 Popover] 修复目标元素消失时位置错误问题

#### 3.2.37

-   组件[文本溢出指令 v-ellipsis]修改文本溢出英文自动换行和区 innerHTML 显示错误

#### 3.2.36

-   组件[树选择 TreeSelect]使 showParentName 优先级高于子父级不关联配置 checkStrictly,showParentName 为 true 时无论子父
    级是否关联都回显路径
-   组件[输入框 InputNumber]优化修改 tips 首次显示精度问题

#### 3.2.34

-   组件[树 Tree]添加 highlightDisabled 配置，解决多选模式下禁用节点高亮问题
-   组件[气泡确认框 Popover] 添加属性
-   组件[文本溢出指令 v-ellipsis] 优化改版

#### 3.2.31

-   组件[树 Tree]对子父级不联动且多选的树,不重置勾选状态,由节点自身 checked 状态控制

#### 3.2.30

-   组件[日期 DatePicker]新增属性 disabledTips：按钮禁用时的 tips 提示文案
-   组件[表格 Table] 修改表格是复选框对齐+tooltips 的 z-index 层级

#### 3.2.28

-   组件[页签 Tabs] border 状态默认背景由无色改为白色
-   组件[提示说明 Popover] popover 添加 append-to 属性

#### 3.2.27

-   组件[页签 Tabs] 解决 segment 状态左右切换时选择态白色背景错乱

#### 3.2.25

-   组件[表格 Table] 修改树形表格的缩进

#### 3.2.24

-   组件[树 Tree] 添加节点点击前回调函数配置，处理点击拦截;解决vue@3.3.9以上版本控制台报最大递归数问题

#### 3.2.23

-   组件[选择器 SelectCreate] 修复已选标签删除的 deleteSelect 事件
-   组件[表格 Table] 修改表格数据为空时，底框的线还进行渲染

#### 3.2.17

-   组件[表格 Table] Row 对象新增 checkDisableTip 字段，用于复选框上 disable 后的文本提示

#### 3.2.16

-   组件[级联选择器 Cascader]修复单选看板再次打开时，选中状态错误；还原度 bug 修复
-   组件[表格 Table]
    -   修改复选的 tooltip 为基于屏幕定位，避免父级 overflow 导致提示框无法正常显示的问题
    -   表格扩展 scrollToById 方法，负责制定表格滚到到固定的行

#### 3.2.15

-   组件[级联选择器 Cascader]修复 hover 类型，回显选中样式错误
-   组件[输入框 input]优化修改输入框字体大小
-   组件[选择器 Select]修复 id 为 number 类型的 0 时数据更新问题
-   组件[表格 Table]修改树形表格，点击展开收起，还能触发行点击事件，修改表格的 padding 为 16px 12px

#### 3.2.13

-   组件[级联选择器 Cascader] 解决 showAllLevels 为 false 时，默认选中项带出全路径
-   组件[侧弹窗 drawer] 解决关闭按钮背景色大小、圆角改变

#### 3.2.9

-   组件[输入框 Input] 解决输入过程中，将字符串进行计算后更新数值，导致输入不成功 -0. => 0 的情况

#### 3.2.5

-   组件[表格 TreeSelect] 解决 clear 事件不触发的问题
-   组件[消息提示 Message] 解决右侧按钮与标题重叠问题

#### 3.2.3

-   组件[表格 Table] 新增 emptyText 参数，解决默认显示 -- 的问题

#### 3.2.2

-   组件[表格 Table] 解决默认不显示某列的问题
-   组件[提示说明 Tips] 新增额外监听元素大小变化时更新位置

#### 3.2.1

-   组件[表格 Table] 解决默认不显示某列的问题

#### 3.1.70

-   组件[提示说明 Tips] 新增额外监听元素大小变化时更新位置

#### 3.1.69

-   组件[级联选择器 Cascader] 解决多选结果 tags 无间隔问题；解决 form 表单验证初始化触发验证问题

#### 3.1.68

-   组件[树 Tree] 解决 searchAsTree 时 节点展开问题

#### 3.1.67

-   组件[按钮 Button] 解决原生 form 表单内回车事件会自动调取原生 button 点击事件的问题

#### 3.1.66

-   组件[日期选择器 DatePicker]优化左右切换 hover 样式；date 类型新增 yearSelectHide 属性，用于年选择控件显示隐藏
-   组件 [输入框 Input] 新增 autosize 属性，修改相关样式
-   组件 [输入框 Message] [复选框 radio] 修改样式

#### 3.1.65

-   组件[级联选择器 Cascader]修复多选数量统计错误问题

#### 3.1.64

-   组件[页签 Tabs] 修复 segment 状态页签长度不一时左右切换箭头显现的问题；自定义宽度添加溢出隐藏
-   组件[搜索 Search] 修改回车 Icon 和清空 Icon 显示规则
-   组件[级联选择器 Cascader] 修复多选过多时，popver 显示不下问题（新增 multiplePopverMaxHeight 属性）;修复多选数量统计
    错误问题

#### 3.1.63

-   组件[级联选择器 Cascader] 修复 teleportTo 报错问题
-   组件[按钮 Button] 实现不通 type 类型下带图标，图标颜色与按钮文字颜色一致
-   组件[对话框 Modal] 填加全屏弹框 Header 插槽
-   组件[级联选择器 Cascader] 修复多选可搜索时，搜索文案重复问题
-   组件[搜索 Search] 修复回车 iconhover 样式，暴露 clear 事件

#### 3.1.59

-   组件[穿梭框 Anchor] 修复监听元素没加载报错

#### 3.1.58

-   组件[穿梭框 Transfer] 修复有 children 为空数组的节点时，选中事件无效问题

#### 3.1.57

-   组件[选择器 Select] 触发器回显已选项数字字重改为 700

#### 3.1.56

-   组件[搜索 Search] 修改有搜索建议状态下，无搜索值不显示面板

#### 3.1.54

-   组件[搜索 Search] 增加默认空状态，自定义空状态插槽，修复动态 disabled，修改面板 shadow 样式

#### 3.1.53

-   组件[数字输入框 InputNumber] 新增 InputNumber input 事件文档
-   组件[锚点 Anchor] 优化锚点滚动区域变化时监听问题

#### 3.1.52

-   组件[树选择 TreeSelect] 修复自定义 nodeKey 时触发器回显问题
-   组件[日期选择器 DatePicker]dateTimeRange 类型，根据步长设置默认选中的结束时间点；修复 dateTime 类型，无 scope 属性时
    回显错误问题
-   组件[级联选择器 Cascader]修复多选时提示信息闪动问题

#### 3.1.51

-   组件[搜索 Search] 增加回车 Icon，修改下拉选项字体大小，hover 样式，
-   组件[搜索 listSkeleton]骨架屏修改背景色
-   组件[日期选择器 DatePicker] 日期组件包可选择时间点，切换日期时会默认日期的 00:00, 但是如果是当前天时不会切换到 00:00

#### 3.1.50

-   组件[搜索 Search] 更新文字超长显示 tip 提示

#### 3.1.49

-   组件[锚点 Anchor] 更新锚点滚动获取 offsetTop 规则

#### 3.1.48

-   组件[树选择 TreeSelect] 添加手动 blur 方法
-   组件[级联选择器 Cascader] 修改多选 tags 为组件库 tag；修改简易样式
-   组件[日期选择器 DatePicker] 修复 datetimerange 有默认值时，只选择开始时间时，input 框中的结束时间错误；修改简易样式
-   组件[锚点 Anchor] 更新锚点滚动获取 offsetTop 规则

#### 3.1.47

-   组件[页码 Pagination] 添加页码变化得监听事件

#### 3.1.46

-   组件[树选择 TreeSelect] 添加 blur 失焦事件
-   组件[表格 Table] 新增 formatter 回调函数， 用于批量修改表格显示值的问题
-   组件[日期选择器 DatePicker] 修复 datetimerange 只选择开始时间时，input 框中的结束时间错误；datetimerange 结束时间点
    默认选中 23:59:59；date 类型月份左右切换时，自动跳转到上一年/下一年

#### 3.1.45

-   组件 [上传图片 imageUpload] 修改上传文件超出可选数量的回调函数，同时自定义验证方法的验证失败后的图片不进行展示

#### 3.1.44

-   组件[树 Tree] [树选择 TreeSelect] 添加 returnParentNode 配置多选情况下是否返回父节点已勾选数据；修复树形搜索交互问题

#### 3.1.43

-   组件[表格 Table] 拖拽时避免触发排序事件
-   组件[表格 Table] 所有行数据为 disable 状态时，表头默认 disable 不可选中

#### 3.1.42

-   组件[级联选择器 Cascader]修复带搜索功能时，placholder 显示错误问题
-   组件[树 Tree] [树选择 TreeSelect] 添加节点展开和收起事件

#### 3.1.41

-   组件[级联选择器 Cascader]修复 v-model 初始值为空时，手动更改绑定值不生效问题；修改多选 tags 样式；新增
    placeholderStyle 属性，可自定义 placeholder 样式；新增单选结果超出省略效果；新增 simpleStyle 开启简易风格；新增
    teleportTo 自定义下拉面板渲染的父元素
-   组件[穿梭框 Transfer] 修复搜索无数据样式

#### 3.1.40

-   组件[选择器 Select] 修复 showName 字段不显示的问题

#### 3.1.39

-   组件[日期选择器 DatePicker] 修复 type="datetimerange"，timePicker 为'H'时，回显错误问题；日选择面板，小于 10 的天数
    ，去掉前面拼接的 0
-   组件 [上传图片 imageUpload] 修改图片缩放得规则
-   组件[表格 Table] 添加表格奇偶行变色

#### 3.1.38

-   组件[表格 Table] 新增单元格方法 cellIdFn

#### 3.1.37

-   组件[页签 Tabs]修复页签在滚动状态时文字过长展示异常的问题

#### 3.1.36

-   组件[页签 Tabs]修复页签滚动逻辑

#### 3.1.35

-   组件[级联选择器 Cascader]修复多选宽度小时，选择框变形

#### 3.1.34

-   组件[表格 Table] 修改从最后一列合并后，倒数的列不会有右边线的问题

#### 3.1.33

-   组件[表格 Table] 拓展合并第一列的时候，复现框勾选的逻辑，如果第一列合并，复选框也会自动合并，同时勾选后返回第一列所
    有合并的 ID 值

#### 3.1.32

-   组件[树 Tree] 只有一级节点时删除展开节点的 icon 占位
-   组件[级联选择器 Cascader]新增 dropPanelSingleWidth 属性，自定义下拉看板每一层级的宽度;

#### 3.1.31

-   组件[页签 Tabs]修改选中态的文字样式

#### 3.1.30

-   组件[页签 Tabs]增加前置插槽的功能
-   组件[表格 Table] 表格列插槽中新增返回 index 属性，删除解构相关的操作

#### 3.1.29

-   样式 (提示说明 Tips) 修改指令 tips 字体大小，增加黑色透明 tips 边框颜色

#### 3.1.28

-   组件[级联选择器 Cascader]clear 事件未清空 v-model 绑定值、修复多选选中项超长时，数据显示错位级 popver 的 padding 修
    改、修复多选无子集时，点击报错
-   组件[侧弹窗 drawer] 点击外部元素关闭增加可设置忽略的类名，设置后点击当前类名下的元素不进行关闭弹窗

#### 3.1.27

-   组件[级联选择器 Cascader]新增自定义节点功能；修复异步更新 modelValue 值不生效
-   组件[穿梭框 Transfer]点击清空按钮，保留左侧禁用选中效果

#### 3.1.26

-   组件[级联选择器 Cascader] 修复 hover 触发方式，仅末级可选不生效；修复 hover 触发方式，hover 无子集的节点，上一个节点
    的子集无法收起；禁用时隐藏 clear 图标；修复多选有默认选中项时错位；修复节点过长时，搜索错位；
-   组件[树 Tree] [树 TreeSelect] 添加节点的鼠标移入移出事件

#### 3.1.25

-   组件[级联选择器 Cascader] 修复禁用项无法展开问题、修复 lastStage 下，childrenKey 无效问题
-   组件[表格 Table] 添加对表头的插槽的列信息回调

#### 3.1.24

-   组件[级联选择器 Cascader] 新增 multipleTagsMaxHeight 属性控制多选标签最大高度；修改搜索交互；修改 maxTagCount 为 0
    时交互；新增自定义 label 及样式；新增节点 disabled 状态
-   组件[输入框 Input] 优化 input 框 textarea 类型高度问题
-   组件[树 Tree] 暴露出 changeExpand 和 checkAll 组件方法用于树的展开收起和多选情况下的全选/全不选
-   组件[步骤条 Steps] 修改 title 不超出宽度不展示 tips

#### 3.1.23

-   组件[日期选择 DatePicker] 新增 maxAllowedDays 属性，控制最大可选天数（天范围选择时，最大可选天数：开始日期选择后，超
    出最大天数的日期将被禁用）
-   组件[级联选择器 Cascader] 新增 valueKey、labelKey、childrenKey 属性自定义数据字段；多选级联 change 事件返回选中节点
    的完整数据；修改暂无数据样式；修改看板 border-radius
-   组件[上传图片 imageUpload] 修改上传中的文字和进度条的层级

#### 3.1.22

-   组件[选择器 Select] 默认搜索时大小写敏感
-   组件[选择器 SelectCreate] 动画效果修改

#### 3.1.21

-   组件[页签 Tabs] 修复 type="border" 使用插槽报错
-   组件[提示说明 Tips] 新增 mouseEnter 事件、mouseLeave 事件

#### 3.1.20

-   组件[树 Tree] 仅末级可选树组件搜索结果不过滤非末级节点

#### 3.1.19

-   组件[表格 Table] 表格列插槽中新增返回 index 属性，为当前行的索引

#### 3.1.18

-   组件[树 Tree] 树形搜索时不过滤不可选节点和禁用节点

#### 3.1.17

-   组件[树 Tree] 修复组件暂无内容时文本定位;修复树形搜索时展示结果以及穿梭框嵌套问题
-   组件[表单 Form] 修改必填星号的位置

#### 3.1.16

-   组件[对话框 Modal] 修复弹框去掉 footer 不居中的问题
-   组件[上传图片 imageUpload] 修改引用 meri-icon 的部分名称

#### 3.1.15

-   组件[选择器 Select] 新增属性 valueKey,labelKey
-   组件[单选框组 RadioGroup] 新增表单校验
-   组件[消息提示 Message] 新增关闭所有类型

#### 3.1.14

-   组件[树 Tree][树选择 TreeSelect] 添加字段 searchAsTree，值为 true 时树形展示搜索结果

#### 3.1.13

-   组件[表格 Table] 表头设置增加 z-index

#### 3.1.12

-   组件[表格 Table] 增加表头插槽
-   组件[表单 Form] 修改 label 对齐样式

#### 3.1.11

-   组件[消息通知 Notification] 阴影色值修改
-   组件[侧弹窗 drawer] 更改阴影为--shadow-2
-   组件[穿梭框 Transfer] 传递 Tree 组件 slots
-   组件[日期选择器 DatePicker] 选择时间范围，仅选择一个日期时，禁用确定按钮；修改弹框 box-shadow

#### 3.1.10

-   组件[上传图片 imageUpload] 添加加载图片失败后默认的图片

#### 3.1.9

-   组件[加载 loading] 增加延迟设置为 0 的时候同步执行

#### 3.1.8

-   组件[树 Tree] 修复树的数据改变高亮元素没更新的问题

#### 3.1.7

-   组件[树 Tree] 添加 checkHighlight 和 highlightItem 属性解决多选状态下高亮情况

#### 3.1.5

-   组件[级联选择器 tips] 文本溢出增加自定义 class 属性
-   组件[加载 loading] 增加延迟设置

#### 3.1.4

-   组件[级联选择器 Cascader] 修复弹出动画问题
-   组件[树选择 TreeSelect] 新增 change 事件的第三个参数
-   组件[树 Tree][树选择 TreeSelect] 新增 nodeClick 事件获取当前交互节点;多选添加配置 multipleHighlight 控制当前操作节点
    是否高亮;

#### 3.1.3

-   组件[对话框 Modal] 新增是否使用组件滚动条

#### 3.1.2

-   组件[对话框 Modal] 修复 topY&align-center 参数同时存在未居中问题
-   组件[选择器 Select] 修复圆角背景色问题
-   组件[输入框 Input] 新增 disabled 状态 tips 提示功能
-   组件[选择器 Select] 新增多选的 tag 自定义文案功能

#### 3.1.1

-   组件[级联选择器 Cascader]新增 checkStrictly 属性取消子父级联动（从而可选任意一级）；修改 lastStage 属性，多选仅末级
    显示多选框
-   组件[对话框 Modal] 修复弹框弹出报错问题

#### 0.1.179

-   组件 [日期选择器 DatePicker]新增 placeholderStyle 属性自定义 placeholder 样式；新增 simpleStyle 属性开启简易样式
-   组件 [表格 Table] 修改固定列无法固定的情况

#### 0.1.178

-   组件 [树 Tree] 添加树的空状态展示
-   组件 [对话框 Modal] 添加标题超出 hover 时使用组件中的 tips 提示

#### 0.1.177

-   组件 [表单 Form] 修改错误提示间隔
-   组件 [日期选择器 DatePicker] 新增 placeholder 实时显示选中结果，修复下拉框选择年份、月份，弹框异常关闭问题

#### 0.1.176

-   修改树形子级缩进长度
-   组件 [输入框 Input] 修改输入框节点圆角样式
-   组件 [输入框 InputNumber] 修改输入框 tips 触发规则

#### 0.1.175

-   组件 [树 Tree] 不可选节点文字颜色改为 600
-   组件 [表格 Table] 修改树形表格样式
-   组件 [表格 Table] 修改表格内容太多，复选框不能展开的问题

#### 0.1.174

-   组件 [树 Tree] 筛选面板选中后展开选中后节点；筛选面板宽度超长开启滚动
-   组件 [选择器 Select] 新增属性 placeholderColor
-   组件 [树选择 TreeSelect] 修改 form 表单在校验树选择时出现的异常

#### 0.1.172

-   组件 [表格 Table] 新增 cellClassNameFn cellStyleFn 回调函数来控制每个单元格的样式

#### 0.1.171

-   组件 [消息弹出框 MessageBox ] 新增 size 属性

#### 0.1.170

-   组件 [输入框 Input] 兼容页面缩放溢出隐藏提示信息展示异常的问题,修改 disabled 需求
-   组件 [数字输入框 InputNumber] 兼容页面缩放溢出隐藏提示信息展示异常的问题
-   组件 [表格 Table] 新增 treeLinkage 树形来控制表格联动状态

#### 0.1.169

-   组件 [面包屑 Breadcrumb] 溢出隐藏添加鼠标悬浮提示语
-   组件 [数字输入框 InputNumber] 去掉原生 title
-   组件 [树 Tree] change 事件添加第三个参数为当前操作节点
-   组件 [对话框 Modal] 修复滚动条显示问题

#### 0.1.168

-   组件 [对话框 Modal] 修复输入框异常数据 tips 显示空问题

#### 0.1.167

-   组件 [对话框 Modal] 修改弹框高度
-   组件 [数字输入框 InputNumber] InputNumber 组件阻止 mouse wheel 事件

#### 0.1.165

-   组件 [选择器 Select] 新增 panelSearchPlaceholder 属性
-   组件 [日期选择器 DatePicker] 将下拉框改为 Popover
-   组件 [树 Tree] [树选择 TreeSelect] 新增 selectedExpand 属性,选中项默认展开

#### 0.1.164

-   组件 [时间选择器 TimePicker] 下拉框改用 Popover 组件

#### 0.1.163

-   组件 [对话框 Modal] 新加 align-center 参数

#### 0.1.162

-   组件 [数字输入框 InputNumber] 修改数字输入框精度限制

#### 0.1.161

-   组件 [数字输入框 InputNumber] 修复数字输入框异常数据 tips 显示空问题

#### 0.1.160

-   组件 [日期选择器 DatePicker] 新增日期选择器可自定义显示类型

#### 0.1.159

-   组件 [数字输入框 InputNumber] 修复数字输入框异常数据 tips 显示空问题
-   组件 [树选择 TreeSelect] 新增 open 方法

#### 0.1.158

-   组件 [树选择 TreeSelect] 新增 searchShowParentName 属性,配置搜索列表项是否回显完整路径

#### 0.1.157

-   组件 [选择器 Select] 新增 maxWidth 属性,完善 hover 样式问题,tips 样式

#### 0.1.156

-   组件 [选择器 Select] 修复组件中的 Tips 文字溢出问题
-   组件 [提示说明 Tips] 新增 mainAxis 属性
-   组件 [对话框 Modal] 修复组件中二次确认弹框文字溢出问题

#### 0.1.155

-   组件 [树 Tree] [树选择 TreeSelect] 向树的 data 改变而触发的 change 事件中传递已选中节点信息
-   组件 [表单 Form] 当表单执行 clearValidate 阻止校验继续执行

#### 0.1.154

-   组件 [选择器 Select] 虚拟列表性能优化, 修复虚拟列表搜索定位问题, 搜索性能问题,样式问题
-   组件 [选择器 Select] 组件中的所有 Tips 添加了最大宽度 420px, 最大高度 480px
-   组件 [按钮 Button] 按钮自定义宽度时，loading 样式问题修复
-   组件 [对话框 Modal] 组件距离顶部的偏移量设置百分比不生效 bug 修复
-   组件 [树 Tree]修复了 widthAuto 失效问题
-   组件 [树选择 TreeSelect]修复了虚拟树选择节点过多问题

#### 0.1.153

-   组件 [下拉菜单 Dropdown] 添加选项点击事件

#### 0.1.152

-   组件 [数字输入框 InputNumber] disable 状态优化
-   组件 [输入框 Input] 兼容自定义表格 hover 事件
-   组件 [选择器 Select] 新增属性 panelSearchable 支持配置下拉面板里的搜索
-   组件 [树选择 TreeSelect] 1、展开定位处理;2、同步 Select 组件 panelSearchable 属性,支持配置面板内搜索

#### 0.1.151

-   组件 [树 Tree] [树选择 TreeSelect] 插槽占位修改

#### 0.1.150

-   组件 [页签 Tabs] 新增插槽
-   组件 [级联选择器 Cascader] 级联选择器选中样式更改

#### 0.1.149

-   组件 [输入框 Input] 优化 input 输入框 autofocus 属性

#### 0.1.148

-   组件 [上传图片 imageUpload] 添加预览的事件 preview,展示前返回当前文件对象，关闭时不返回任何参数

#### 0.1.147

-   组件 [输入框 Input] 更新配置文档,新增需求提示样式修改,新增图标修改,优化自动获取焦点

#### 0.1.146

-   组件 [上传图片 imageUpload] 添加预览前的事件 预览图片事件 preview

#### 0.1.145

-   组件 [页码 Pagination] 按钮不居中样式
-   组件 [加载 loading] loadTextOptions 默认不展示加载中

#### 0.1.144

-   组件 [输入框 Input] 新增 autofocus 属性,input 框焦点颜色修改
-   组件 [数字输入框 InputNumber] 新增 autofocus 属性
-   组件 [按钮 Button] 新增 link 类型的蓝色 loading 态

#### 0.1.143

-   组件 [提示说明 Tips] 修改 darkTransparent 主题下的三角错位
-   组件 [选择器 Select] 修复单选搜索问题,padding 优化,cancel 事件抛出问题
-   组件 [输入框 Input] 新增鼠标 hover 显示 tips 需求
-   组件 [数字输入框 InputNumber] 新增鼠标 hover 显示 tips 需求
-   组件 [加载 Loading] 传参 text 未显示

#### 0.1.142

-   组件 [对话框 Modal] 修改添加滚动条组件之后高度参数不生效问题
-   组件 [树选择 TreeSelect] 同步 select 组件的 noborder 属性,支持无边框模式
-   组件 [级联选择器 Cascader] 带默认选中问题修改
-   组件 [页签 Tabs] 报错处理

#### 0.1.141

-   组件 [页签 Tabs] 在 data 属性中新增自定义 class 属性

#### 0.1.140

-   样式 (表单 Form) 新增表单的时间选择器、数组选择框检验错误的样式

#### 0.1.139

-   组件 [表格 Table] 修改最后一行没有下横线
-   组件 [树 Tree] 增加功能，tree 节点数据 hideCheckbox 为 true 时隐藏节点的 checkbox
-   组件 [树选择 TreeSelect] 添加 loading 属性，控制数据为空时是否展示 loading 动画

#### 0.1.138

-   组件 [下拉菜单 Dropdown] 修复样式问题以及弹出框宽度设定
-   组件 [侧边栏 SidebarCustom] 修复距离左侧宽度计算

#### 0.1.137

-   修改在 delete 回调函数参数中会将传入的自定义属性添加
-   修改预览问题的层级，自动增长
-   修改插画 svg 图底部边距错误问题
-   修改按钮 large、medium 最小宽度为 80px
-   修改 select 组件的空状态显示问题
-   解决使用 inject 注入 FormItem、Form 时报的警告

#### 0.1.104

-   修复编译：import require$$0 from 'vue' 导致的问题

#### 0.1.103

-   组件 [表格 Table] 复选框表头触发区域修改为整个单元格
-   组件 [单选框 Radio] 样式修改：单选框选中原点尺寸放大的比例修改为 50%，diabled 状态下未选中单选框圆圈背景颜色修改为
    gray-0
-   组件 [上传文件 UploadFile & 上传图片 UploadImage] preview:上传组件的新增预览属性 preview
-   组件 [上传文件 UploadFile & 上传图片 UploadImage] Bug 修复:修改初始化默认值不显示默认图片的 Bug
-   组件 [上传文件 UploadFile & 上传图片 UploadImage] 样式修改:修改报错文字的间距以及字体大小

#### 0.1.102

-   组件 [表格 Table] 新增 activeRows 属性，完成表格多行高亮显示
