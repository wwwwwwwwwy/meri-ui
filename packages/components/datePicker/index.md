---
index: 0
text: 日期选择器 DatePicker
componentIndex: 1
sidebarDepth: 2
---
# 日期选择器DatePicker

## 基础用法

### 选择某一天
<demo src="./test/datePicker.vue" langue="vue"  title="" desc="以'天'为基本单位，基础的日期选择控件，通过type设置时间类型">
</demo>

### 选择某一周
<demo src="./test/week.vue" langue="vue"  title="" desc="选择周">
</demo>

### 选择某一月
<demo src="./test/monthType.vue" langue="vue"  title="" desc="选择月">
</demo>

### 选择某一年
<demo src="./test/yearType.vue" langue="vue"  title="" desc="选择年">
</demo>

### 禁用
<demo src="./test/disabled.vue" langue="vue"  title="禁用" desc="通过设置disabled属性，禁用选择器">
</demo>

### 自定义每项样式以及禁用逻辑
<demo src="./test/custom.vue" langue="vue"  title="自定义每项样式以及禁用逻辑" desc="通过设置itemMapHandle属性">
</demo>

### 关闭清空选中项
<demo src="./test/clearable.vue" langue="vue"  title="去掉清空按钮" desc="通过设置clearable为false，去掉清空按钮">
</demo>

### 自定义宽度
<demo src="./test/width.vue" langue="vue"  title="触发器宽度" desc="通过设置width属性设置触发器宽度">
</demo>

### 自定义提示文案
<demo src="./test/caption.vue" langue="vue"  title="提示文案" desc="通过设置placeholder和caption属性，设置提示文案">
</demo>

### 开启简易样式
<demo src="./test/simple.vue" langue="vue"  title="简易样式" desc="通过设置simpleStyle属性为true开启简易样式">
</demo>

### 限定可选时间段
<demo src="./test/scope.vue" langue="vue"  title="" desc="scope属性限定选择范围，中间以'-'分隔">
</demo>

### 选择范围（天）
<demo src="./test/dateRange.vue" langue="vue"  title="" desc="以'天'为基本单位，选择范围">
</demo>

### 选择范围（周）
<demo src="./test/weekRange.vue" langue="vue"  title="" desc="以'周'为基本单位，选择范围">
</demo>


### 选择范围（月）
<demo src="./test/monthRange.vue" langue="vue"  title="" desc="以'月'为基本单位，选择范围">
</demo>

### 选择范围（年）
<demo src="./test/yearRange.vue" langue="vue"  title="" desc="以'年'为基本单位，选择范围">
</demo>

### 选择日+时间点
<demo src="./test/dateTime.vue" langue="vue"  title="" desc="选择年月日+时间点">
</demo>

### 选择范围（时间点）
<demo src="./test/datetimerange.vue" langue="vue"  title="" desc="时间点+区间">
</demo>

### 显示一个看板
<demo src="./test/singlePanel.vue" langue="vue"  title="" desc="选择范围时，仅显示一个看板，用于不允许跨年、跨月的情况">
</demo>

### 隐藏年份选择
<demo src="./test/yearSelectHide.vue" langue="vue"  title="" desc="隐藏选择年份下拉框，用于无需区分年份，选择月、日的场景">
</demo>

### range类型点击确定前的拦截
<demo src="./test/beforeConfirmClick.vue" langue="vue"  title="" desc="范围类型点击确定前的拦截，用于需要特殊处理是否允许回显选中结果的情况">
</demo>

### range类型手动修改看板选中时间
<demo src="./test/lock.vue" langue="vue"  title="" desc="结合底部插槽，可实现锁定周期功能">
</demo>

### 看板内部切换日期类型
<demo src="./test/showTypeSwitch.vue" langue="vue"  title="" desc="showTypeSwitch设置为true可显示看板内部切换日期类型">
</demo>

### 时间点、时间段切换
<demo src="./test/toggleRange.vue" langue="vue"  title="" desc="toggleRange设置为true可切换时间点、时间段">
</demo>

## API

### Attributes

| 名称               | 类型           | 可选值                                                                   | 默认值                             | 说明                                                                                                                         |
| ------------------ |--------------|-----------------------------------------------------------------------|---------------------------------|----------------------------------------------------------------------------------------------------------------------------|
| modelValue/v-model | string       | --                                                                    | ''                              | 绑定值                                                                                                                        |
| width              | number       | --                                                                    | 240                             | 触发器宽度                                                                                                                      |
| disabled           | boolean      | --                                                                    | false                           | 禁用整个组件                                                                                                                     |
| caption             | string       | --                                                                    | ''                              | 前置标签                                                                                                                       |
| clearable          | boolean      | --                                                                    | true                            | 是否可以清空                                                                                                                     |
| type               | string       | year/month/date/datetime/yearrange/monthrange/daterange/datetimerange | date                            | 日期类型                                                                                                                       |
| placeholder        | string       | --                                                                    | 选择日期                            | 提示文案                                                                                                                       |
| scope              | string       | --                                                                    | ''                              | 限定可选时间段                                                                                                                    |
| itemMapHandle | Function     | --                                                                    | undefined                       | 自定义每项样式以及禁用逻辑 |
| timePicker         | object       | '{format:"hms",stepH:1,stepM:15,stepS:15}'                            | '{format:"hms"}'                | 日期+时间点类型（datetime），timePicker组件相关属性（注意：仅仅支持时间格式相关，如，format,stepH等，modelValue,scope依然由日期组件控制）                               |
| format | string       | --                                                                    | ''                              | 显示在输入框中的格式                                                                                                                 |
| range-separator | string       | --                                                                    | -                               | 选择范围时的分隔符,配合format使用                                                                                                       |
| popoverAttrs     | PopoverProps | {}                                                                    | --                              | popover组件的属性            属性参考 [Popover props](https://dev.meos.center/meri-plus/packages/components/popover/#popover-props) |
| placeholderStyle     | object       | {}                                                                    | --                              | 自定义placeholder样式                                                                                                           |
| simpleStyle     | boolean      | false                                                                 | --                              | 是否开启简易样式                                                                                                                   |
| maxAllowedDays     | Number       | 0                                                                     | --                              | 天范围选择时，最大可选天数：开始日期选择后，超出最大天数的日期将被禁用                                                                                        |
| singlePanel     | boolean      | false                                                                 | --                              | 范围类型是否仅显示单个看板 - 用于不允许跨年、跨月的情况                                                                                              |
| yearSelectHide     | boolean      | false                                                                 | --                              | 隐藏选择年份下拉框，用于无需区分年份，选择月、日的场景                                                                                                |
| beforeConfirmClick     | function     |                                                                       | --                              | 范围类型点击确定前的拦截，用于需要特殊处理是否允许回显选中结果的情况                                                                                         |
| forbidPanelHide     | boolean      | false                                                                 | --                              | 下拉看板禁止关闭，用于特殊场景下用户需要自主控制看板不关闭的情况                                                                                           |
| confirmBtnAttr     | object       | '{disabled: false,loading: false}'                                    | --                              | type=range类型，确定按钮属性，需要配合forbidPanelHide，否则点击确定后会自动关闭看板                                                                     |
| panelDefaultDate     | string       | ''                                                                    | --                              | 单个看板，看板头部默认选中的年（年、月）（例：type=date可设置为'2024.02';type=month，可设置为'2024'）                                                       |
| startPanelDefaultDate     | string       | ''                                                                    | --                              | type=range，第一个看板头部默认选中的年（年、月）                                                                                              |
| endPanelDefaultDate     | string       | ''                                                                    | --                              | type=range，第二个看板头部默认选中的年（年、月）                                                                                              |
| disabledTipsText     | string       | ''                                                                    | --                              | 整个组件禁用时提示文案                                                                                                                |
| scopeDisabledTipsText     | string       | ''                                                                    | --                              | 禁用节点的提示文案                                                                                                                  |
| confirmBtnText     | string       | ''                                                                    | 确定                              | 确定按钮文案                                                                                                                     |
| cancelBtnText     | string       | ''                                                                    | 取消                              | 取消按钮文案                                                                                                                     |
| showTypeSwitch     | boolean      |                                                                       | false                           | 看板内是否显示日、周、月、年切换                                                                                                           |
| typeSwitchRange     | boolean      |                                                                       | false                           | showTypeSwitch=true时，是否开启范围选择                                                                                              |
| typeSwitchList     | Array        | 'date', 'week', 'month', 'year'                                       | 'date', 'week', 'month', 'year' | showTypeSwitch=true时，自定义可以切换的类型列表                                                                                          |
| typeSwitchSelected     | string       | 'date'                                                                | 'date', 'week', 'month', 'year' | showTypeSwitch=true时，当前选中的时间类型（v-model:typeSwitchSelected）                                                                                           |
| toggleRange     | boolean      |                                                                  | false                           | toggleRange设置为true可切换时间点、时间段                                                                                           |



### Events

| 名称    | 回调参数                       | 说明                          |
| ------- | ------------------------------ |-----------------------------|
| change  | (value: string) | 绑定值变化时触发                    |
| clear   | event                            | clear 事件                    |
| blur    | event                             | 使选择器的输入框失去焦点, 并隐藏下拉框        |
| focus   | event                             | 使选择器的输入框获取焦点, 并打开下拉框        |
| typeSwitchChange   | event                             | showTypeSwitch=true时，切换日期类型 |

### Slots

| 名称    | 默认 | 说明         |
| :------ |:---| :----------- |
| footerOperate | 无  |底部左下角插槽

### Exposes

| 名称    | 说明                 | 类型      |
| :------ |:-------------------|:--------|
| handleSetRangeSelected | 手动修改range看板开始、结束时间 | ({startTime:string,endTime:string})=>void