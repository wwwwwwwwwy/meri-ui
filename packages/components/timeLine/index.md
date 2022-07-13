<!--
 * @Author: guoxiaohuan
 * @Date: 2022-06-27 09:50:05
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-13 19:51:07
 * @Description: 
-->
# 时间轴 timeline

常用的操作按钮

## 演示

### sort 排列方式


### source 数据数组


### direction 显示方向


### readonly 只读状态


### size 尺寸


### lineType 线条类型



### defaultColor 默认颜色


## API

### Attributes

| 名称       | 类型   | 可选值            | 默认值  | 说明 | 必须 |
| :--------- | :----- | :---------------- | :------ | :------------- | :------ |
| sort | String | default/number/icon | default | 是否带序号，默认不带序号无交互 | No
| source | Array | [] | [] | 当前组件的数据数组 | Yes
| direction | String | vertical/horizontal | vertical | 当前轴显示方向 | No |
| readonly | String | false/true | false | 当前状态为只读 | No |
| size | String | medium/small | medium | 当前轴尺寸| No |
| lineType | String | solid/dashed | solid | 当前轴线条类型| No |
| defaultColor | Boolean | true/false | true | 当前节点颜色| No |


### Attributes source

| 参数       | 类型   | 说明 |
| :--------- | :----- | :---------------- |
| timestamp | String | 标题文字 |
| content | String | 辅助文字 |
| status | String | 当前状态 |
| icon | String | 当前icon名称，sort为icon时为必填项 |
| color | String | 当前节点背景色，defaultColor为false时为必填项 |



### Timeline Events

| 类型       | 参数   | 说明 |
| :--------- | :----- | :---------------- |
| change | (current: any,context?: { e?: MouseEvent }) | 当前事件发生变化时触发 |
