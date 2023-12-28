<!--
 * @Author: qiaoyingchun yilia_qiaoyingchun@163.com
 * @Date: 2023-08-03 14:42:34
 * @LastEditors: qiaoyingchun yilia_qiaoyingchun@163.com
 * @LastEditTime: 2023-12-28 17:58:41
 * @FilePath: \meri-ui\guide\updateLog.md
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->

### 更新指南

Meri Plus 遵循 [Semver](https://semver.org/lang/zh-CN/) 语义化版本规范。

### 发布节奏

-   修订版本号：每周末会进行日常 bugfix 更新。（如果有紧急的 bugfix，则任何时候都可发布）
-   次版本号：每月发布一个带有新特性的向下兼容的版本。
-   主版本号：含有破坏性更新和新特性，不在发布周期内。

### 更新日志

#### 1.0.0

-   🌟 正式发版了

-   0.1.102: Table 新增 activeRows 属性，完成表格多行高亮显示
-   0.1.103:
    -   Table:复选框表头触发区域修改为整个单元格
    -   Radio:
        -   样式修改：单选框选中原点尺寸放大的比例修改为 50%，diabled 状态下未选中单选框圆圈背景颜色修改为 gray-0
    -   UploadFile & UploadImage :
        -   preview:上传组件的新增预览属性 preview
        -   Bug 修复:修改初始化默认值不显示默认图片的 Bug
        -   样式修改:修改报错文字的间距以及字体大小
-   0.1.104:
    -   修复编译：import require$$0 from 'vue' 导致的问题
-   0.1.137:
    -   修改在 delete 回调函数参数中会将传入的自定义属性添加
    -   修改预览问题的层级，自动增长
    -   修改插画 svg 图底部边距错误问题
    -   修改按钮 large、medium 最小宽度为 80px
    -   修改 select 组件的空状态显示问题
    -   解决使用 inject 注入 FormItem、Form 时报的警告
-   0.1.138:
    -   组件 [下拉菜单 Dropdown] 修复样式问题以及弹出框宽度设定
    -   组件 [侧边栏 SidebarCustom] 修复距离左侧宽度计算
-   0.1.139
    -   组件 [表格 Table] 修改最后一行没有下横线
    -   组件 [树 Tree] 增加功能，tree 节点数据 hideCheckbox 为 true 时隐藏节点的 checkbox
    -   组件 [树选择 TreeSelect] 添加 loading 属性，控制数据为空时是否展示 loading 动画
-   0.1.140
    -   样式 (表单 Form) 新增表单的时间选择器、数组选择框检验错误的样式
-   0.1.141
    -   组件 [页签 Tabs] 在 data 属性中新增自定义 class 属性
-   0.1.142
    -   组件 [对话框 Modal] 修改添加滚动条组件之后高度参数不生效问题
    -   组件 [树选择 TreeSelect] 同步 select 组件的 noborder 属性,支持无边框模式
    -   组件 [级联选择器 Cascader] 带默认选中问题修改
    -   组件 [页签 Tabs] 报错处理
-   0.1.143
    -   组件 [提示说明 Tips] 修改 darkTransparent 主题下的三角错位
    -   组件 [选择器 Select] 修复单选搜索问题,padding 优化,cancel 事件抛出问题
    -   组件 [输入框 Input] 新增鼠标 hover 显示 tips 需求
    -   组件 [数字输入框 InputNumber] 新增鼠标 hover 显示 tips 需求
    -   组件 [加载 Loading] 传参 text 未显示
-   0.1.144
    -   组件 [输入框 Input] 新增 autofocus 属性,input 框焦点颜色修改
    -   组件 [数字输入框 InputNumber] 新增 autofocus 属性
    -   组件 [按钮 Button] 新增 link 类型的蓝色 loading 态
-   0.1.145
    -   组件 [页码 Pagination] 按钮不居中样式
    -   组件 [加载 loading] loadTextOptions 默认不展示加载中
-   0.1.146
    -   组件 [上传图片 imageUpload] 添加预览前的事件 预览图片事件 preview
-   0.1.147
    -   组件 [输入框 Input] 更新配置文档,新增需求提示样式修改,新增图标修改,优化自动获取焦点
-   0.1.148
    -   组件 [上传图片 imageUpload] 添加预览的事件 preview,展示前返回当前文件对象，关闭时不返回任何参数
-   0.1.149
    -   组件 [输入框 Input] 优化 input 输入框 autofocus 属性
-   0.1.150
    -   组件 [页签 Tabs] 新增插槽
    -   组件 [级联选择器 Cascader] 级联选择器选中样式更改
-   0.1.151
    -   组件 [树 Tree] [树选择 TreeSelect] 插槽占位修改
-   0.1.152
    -   组件 [数字输入框 InputNumber] disable 状态优化
    -   组件 [输入框 Input] 兼容自定义表格 hover 事件
    -   组件 [选择器 Select] 新增属性 panelSearchable 支持配置下拉面板里的搜索
    -   组件 [树选择 TreeSelect] 1、展开定位处理;2、同步 Select 组件 panelSearchable 属性,支持配置面板内搜索
-   0.1.153
    -   组件 [下拉菜单 Dropdown] 添加选项点击事件
-   0.1.154
    -   组件 [选择器 Select] 虚拟列表性能优化, 修复虚拟列表搜索定位问题, 搜索性能问题,样式问题
    -   组件 [选择器 Select] 组件中的所有 Tips 添加了最大宽度 420px, 最大高度 480px
    -   组件 [按钮 Button] 按钮自定义宽度时，loading 样式问题修复
    -   组件 [对话框 Modal] 组件距离顶部的偏移量设置百分比不生效 bug 修复
    -   组件 [树 Tree]修复了 widthAuto 失效问题
    -   组件 [树选择 TreeSelect]修复了虚拟树选择节点过多问题
-   0.1.155
    -   组件 [树 Tree] [树选择 TreeSelect] 向树的 data 改变而触发的 change 事件中传递已选中节点信息
    -   组件 [表单 Form] 当表单执行 clearValidate 阻止校验继续执行
-   0.1.156
    -   组件 [选择器 Select] 修复组件中的 Tips 文字溢出问题
    -   组件 [提示说明 Tips] 新增 mainAxis 属性
    -   组件 [对话框 Modal] 修复组件中二次确认弹框文字溢出问题
-   0.1.157
    -   组件 [选择器 Select] 新增 maxWidth 属性,完善 hover 样式问题,tips 样式
-   0.1.158
    -   组件 [树选择 TreeSelect] 新增 searchShowParentName 属性,配置搜索列表项是否回显完整路径
-   0.1.159
    -   组件 [数字输入框 InputNumber] 修复数字输入框异常数据 tips 显示空问题
    -   组件 [树选择 TreeSelect] 新增 open 方法
-   0.1.160
    -   组件 [日期选择器 DatePicker] 新增日期选择器可自定义显示类型
-   0.1.161
    -   组件 [数字输入框 InputNumber] 修复数字输入框异常数据 tips 显示空问题
-   0.1.162
    -   组件 [数字输入框 InputNumber] 修改数字输入框精度限制
-   0.1.163
    -   组件 [对话框 Modal] 新加 align-center 参数
-   0.1.164
    -   组件 [时间选择器 TimePicker] 下拉框改用 Popover 组件
-   0.1.165
    -   组件 [选择器 Select] 新增 panelSearchPlaceholder 属性
    -   组件 [日期选择器 DatePicker] 将下拉框改为 Popover
    -   组件 [树 Tree] [树选择 TreeSelect] 新增 selectedExpand 属性,选中项默认展开
-   0.1.167
    -   组件 [对话框 Modal] 修改弹框高度
    -   组件 [数字输入框 InputNumber] InputNumber 组件阻止 mouse wheel 事件
-   0.1.168
    -   组件 [对话框 Modal] 修复输入框异常数据 tips 显示空问题
-   0.1.169
    -   组件 [面包屑 Breadcrumb] 溢出隐藏添加鼠标悬浮提示语
    -   组件 [数字输入框 InputNumber] 去掉原生 title
    -   组件 [树 Tree] change 事件添加第三个参数为当前操作节点
    -   组件 [对话框 Modal] 修复滚动条显示问题
-   0.1.170
    -   组件 [输入框 Input] 兼容页面缩放溢出隐藏提示信息展示异常的问题,修改 disabled 需求
    -   组件 [数字输入框 InputNumber] 兼容页面缩放溢出隐藏提示信息展示异常的问题
    -   组件 [表格 Table] 新增 treeLinkage 树形来控制表格联动状态
-   0.1.171
    -   组件 [消息弹出框 MessageBox ] 新增 size 属性
-   0.1.172
    -   组件 [表格 Table] 新增 cellClassNameFn cellStyleFn 回调函数来控制每个单元格的样式
-   0.1.174
    -   组件 [树 Tree] 筛选面板选中后展开选中后节点；筛选面板宽度超长开启滚动
    -   组件 [选择器 Select] 新增属性 placeholderColor
    -   组件 [树选择 TreeSelect] 修改 form 表单在校验树选择时出现的异常
-   0.1.175
    -   组件 [树 Tree] 不可选节点文字颜色改为 600
    -   组件 [表格 Table] 修改树形表格样式
    -   组件 [表格 Table] 修改表格内容太多，复选框不能展开的问题
-   0.1.176
-   修改树形子级缩进长度
-   组件 [输入框 Input] 修改输入框节点圆角样式
-   组件 [输入框 InputNumber] 修改输入框 tips 触发规则
-   0.1.177
-   组件 [表单 Form] 修改错误提示间隔
-   组件 [日期选择器 DatePicker] 新增 placeholder 实时显示选中结果，修复下拉框选择年份、月份，弹框异常关闭问题
-   0.1.178
    -   组件 [树 Tree] 添加树的空状态展示
    -   组件 [对话框 Modal] 添加标题超出 hover 时使用组件中的 tips 提示
-   0.1.179
    -   组件 [日期选择器 DatePicker]新增 placeholderStyle 属性自定义 placeholder 样式；新增 simpleStyle 属性开启简易样式
    -   组件 [表格 Table] 修改固定列无法固定的情况
-   3.1.1
    -   组件 [级联选择器 Cascader]新增 checkStrictly 属性取消子父级联动（从而可选任意一级）；修改 lastStage 属性，多选仅
        末级显示多选框
    -   组件 [对话框 Modal] 修复弹框弹出报错问题
-   3.1.2
    -   组件 [对话框 Modal] 修复 topY&align-center 参数同时存在未居中问题
    -   组件 [选择器 Select] 修复圆角背景色问题
    -   组件 [输入框 Input] 新增 disabled 状态 tips 提示功能
    -   组件 [选择器 Select] 新增多选的 tag 自定义文案功能
-   3.1.3
    -   组件 [对话框 Modal] 新增是否使用组件滚动条
-   3.1.4
    -   组件 [级联选择器 Cascader] 修复弹出动画问题
    -   组件 [树选择 TreeSelect] 新增 change 事件的第三个参数
    -   组件 [树 Tree][树选择 TreeSelect] 新增 nodeClick 事件获取当前交互节点;多选添加配置 multipleHighlight 控制当前操
        作节点是否高亮;
-   3.1.5
    -   组件 [级联选择器 tips] 文本溢出增加自定义 class 属性
    -   组件 [加载 loading] 增加延迟设置
-   3.1.7
    -   组件 [树 Tree] 添加 checkHighlight 和 highlightItem 属性解决多选状态下高亮情况
-   3.1.8
    -   组件 [树 Tree] 修复树的数据改变高亮元素没更新的问题
-   3.1.9
    -   组件 [加载 loading] 增加延迟设置为 0 的时候同步执行
-   3.1.10
    -   组件 [上传图片 imageUpload] 添加加载图片失败后默认的图片
-   3.1.11
    -   组件 [消息通知 Notification] 阴影色值修改
    -   组件 [侧弹窗 drawer] 更改阴影为--shadow-2
    -   组件 [穿梭框 Transfer] 传递 Tree 组件 slots
    -   组件 [日期选择器 DatePicker] 选择时间范围，仅选择一个日期时，禁用确定按钮；修改弹框 box-shadow
-   3.1.12
    -   组件 [表格 Table] 增加表头插槽
    -   组件 [表单 Form] 修改 label 对齐样式
-   3.1.13
    -   组件 [表格 Table] 表头设置增加 z-index
-   3.1.14
    -   组件 [树 Tree][树选择 TreeSelect] 添加字段 searchAsTree，值为 true 时树形展示搜索结果
-   3.1.15
    -   组件 [选择器 Select] 新增属性 valueKey,labelKey
    -   组件 [单选框组 RadioGroup] 新增表单校验
    -   组件 [消息提示 Message] 新增关闭所有类型
-   3.1.16
    -   组件 [对话框 Modal] 修复弹框去掉 footer 不居中的问题
    -   组件 [上传图片 imageUpload] 修改引用 meri-icon 的部分名称
-   3.1.17
    -   组件 [树 Tree] 修复组件暂无内容时文本定位;修复树形搜索时展示结果以及穿梭框嵌套问题
    -   组件 [表单 Form] 修改必填星号的位置
-   3.1.18
    -   组件 [树 Tree] 树形搜索时不过滤不可选节点和禁用节点
-   3.1.19
    -   组件 [表格 Table] 表格列插槽中新增返回 index 属性，为当前行的索引
-   3.1.20
    -   组件 [树 Tree] 仅末级可选树组件搜索结果不过滤非末级节点
-   3.1.21
    -   组件 [页签 Tabs] 修复 type="border" 使用插槽报错
    -   组件 [提示说明 Tips] 新增 mouseEnter 事件、mouseLeave 事件
-   3.1.22
    -   组件 [选择器 Select] 默认搜索时大小写敏感
    -   组件 [选择器 SelectCreate] 动画效果修改
-   3.1.23
    -   组件 [日期选择 DatePicker] 新增 maxAllowedDays 属性，控制最大可选天数（天范围选择时，最大可选天数：开始日期选择
        后，超出最大天数的日期将被禁用）
    -   组件 [级联选择器 Cascader] 新增 valueKey、labelKey、childrenKey 属性自定义数据字段；多选级联 change 事件返回选中
        节点的完整数据；修改暂无数据样式；修改看板 border-radius
    -   组件 [上传图片 imageUpload] 修改上传中的文字和进度条的层级
-   3.1.24
    -   组件 [级联选择器 Cascader] 新增 multipleTagsMaxHeight 属性控制多选标签最大高度；修改搜索交互；修改 maxTagCount
        为 0 时交互；新增自定义 label 及样式；新增节点 disabled 状态
    -   组件 [输入框 Input] 优化 input 框 textarea 类型高度问题
    -   组件 [树 Tree] 暴露出 changeExpand 和 checkAll 组件方法用于树的展开收起和多选情况下的全选/全不选
    -   组件 [步骤条 Steps] 修改 title 不超出宽度不展示 tips
-   3.1.25
    -   组件 [级联选择器 Cascader] 修复禁用项无法展开问题、修复 lastStage 下，childrenKey 无效问题
    -   组件 [表格 Table] 添加对表头的插槽的列信息回调
-   3.1.26
    -   组件 [级联选择器 Cascader] 修复 hover 触发方式，仅末级可选不生效；修复 hover 触发方式，hover 无子集的节点，上一
        个节点的子集无法收起；禁用时隐藏 clear 图标；修复多选有默认选中项时错位；修复节点过长时，搜索错位；
    -   组件 [树 Tree] [树 TreeSelect] 添加节点的鼠标移入移出事件
-   3.1.27
    -   组件[级联选择器 Cascader]新增自定义节点功能；修复异步更新 modelValue 值不生效
    -   组件[穿梭框 Transfer]点击清空按钮，保留左侧禁用选中效果
-   3.1.28
    -   组件[级联选择器 Cascader]clear 事件未清空 v-model 绑定值、修复多选选中项超长时，数据显示错位级 popver 的 padding
        修改、修复多选无子集时，点击报错
    -   组件[侧弹窗 drawer] 点击外部元素关闭增加可设置忽略的类名，设置后点击当前类名下的元素不进行关闭弹窗
-   3.1.29
    -   样式 (提示说明 Tips) 修改指令 tips 字体大小，增加黑色透明 tips 边框颜色
-   3.1.30
    -   组件[页签 Tabs]增加前置插槽的功能
    -   组件[表格 Table] 表格列插槽中新增返回 index 属性，删除解构相关的操作
  -   待发版
    -   组件[页签 Tabs]修改选中态的文字样式
