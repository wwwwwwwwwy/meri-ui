---
index: 0
text: 开关 Switch
sidebarDepth: 2
---
# 开关Switch

### 基础用法

绑定 `v-model`到一个`string`类型的变量（`checked`或`uncheck`）

<demo src="./test/size.vue" langue="vue"  title="大小演示" desc=" 可以通过size来设置switch大小">
</demo>

<demo src="./test/disable.vue" langue="vue"  title="禁用演示" desc=" 可以通过disabled来设置switch激活状态">
</demo>

<demo src="./test/loading.vue" langue="vue"  title="加载中演示" desc="可以通过loading来设置switch加载中状态">
</demo>

<demo src="./test/switch.vue" langue="vue"  title="切换演示" desc="可以通过beforeChange来设置switch加载中的回调">
</demo>

## API

### 属性

| 名称     | 类型    | 可选值        | 默认值    | 说明
| :------- | :----- | :------------| :-------- | :-------- |
| v-model(modelValue)  | String | checked / uncheck|  uncheck | 绑定的值
| size     | String | default / small|  default | 大小
| loading  | Boolean | true / false|  false | 加载中
| disabled  | Boolean | true / false|  false | 禁用
| beforeChange | function | 无 | 无 | switch状态改变前的钩子， 返回false或者返回Promise 且被reject则停止切换
