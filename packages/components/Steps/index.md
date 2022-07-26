---
index: 0
text: 步骤条 Steps
componentIndex: 4
sidebarDepth: 2
---

# 步骤条 Steps

常用的操作按钮

## 演示

### 方向

<demo src="./test/layout.vue" langue="vue"  title="方向演示" desc=" 可以通过layout来指定方向。"></demo>

### 尺寸

<demo src="./test/size.vue" langue="vue"  title="尺寸演示" desc=" 可以通过size来指定尺寸，区别于标题文字大小。"></demo>

### 间距

<demo src="./test/space.vue" langue="vue"  title="间距演示" desc=" 可以通过space来指定间距。不填写将默认间距20"></demo>

### 线条类型

<demo src="./test/lineType.vue" langue="vue"  title="线条类型演示" desc=" 可以通过lineType来指定线条类型, 默认实线，可配置虚线。"></demo>

### 无序号

<demo src="./test/default.vue" langue="vue"  title="无序号演示" desc=" 不带序号用户不可点击，无hover效果。默认提供三种颜色，推荐默认蓝色，完成绿色，未完成红色，支持颜色自定义。"></demo>

### 带序号分类

<demo src="./test/category.vue" langue="vue"  title="分类演示" desc=" 可以通过category来指定分类，可自行配置是否交互，hover会有底部灰色块的变化。"></demo>

### 只读

<demo src="./test/readonly.vue" langue="vue"  title="状态演示" desc=" 可以通过readonly来指定用户点击操作是否有交互。"></demo>

## API

### Attributes

| 名称       | 类型   | 可选值            | 默认值  | 说明 | 必须 |
| :--------- | :----- | :---------------- | :------ | :------------- | :------ |
| v-model | String | null | null | 带交互时当前交互节点 | No
| category | String | default/number/icon | default | 是否带序号，默认不带序号无交互 | No
| source | Array | [] | [] | 当前组件的数据数组 | Yes
| layout | String | vertical/horizontal | vertical | 当前步骤条显示方向 | No |
| readonly | String | false/true | false | 当前步骤条状态是否可编辑 | No |
| size | String | medium/small | medium | 每个 step 的间距，不填写将默认20。| No |
| space | Number/string | -| 20 | 当前步骤条标题文字大小| No |
| lineType | String | solid/dashed | solid | 当前步骤条线条类型| No |
| defaultColor | Boolean | true/false | true | 当前节点默认颜色（未单独展示，可参考类别）| No |

### Node Attributes （单个对象中的属性）

| 参数       | 类型   | 说明 |
| :--------- | :----- | :---------------- |
| id | String | 对象id (必须)|
| title | String | 标题文字(必须) |
| tips | String | 辅助文字(必须) |
| icon | String | 当前icon名称，category为icon时为必填项 |
| status | String | 当前节点状态 (可配置项finish/error/success, 需要配置其他颜色使用color字段定义)|
| color | String | 定义当前节点背景色，defaultColor为false时为必填项 |

### Events

| 类型       | 参数   | 说明 |
| :--------- | :----- | :---------------- |
| change | (current: any, context?: { e?: MouseEvent }) | 当前事件发生变化时触发 返回当前对象 |
