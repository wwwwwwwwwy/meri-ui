---
index: 0
text: 对话框 Modal
componentIndex: 4
sidebarDepth: 2
componentIndex: 2
---

# 对话框 Modal

常见状态的Modal

## 演示

### Type 类型 info/error

<demo src="./test/type1.vue" langue="vue"  title="mode等于info或者error没有插槽" desc="宽度固定不用设置宽度">
</demo>


###  类型 full
<demo src="./test/type.vue" langue="vue"  title="mode等于info或者error没有插槽" desc="宽度固定不用设置宽度">
</demo>

###  类型 deafult
<demo src="./test/type2.vue" langue="vue"  title="mode等于info或者error没有插槽" desc="宽度固定不用设置宽度">
</demo>

## API

### 属性

| 名称     | 类型    | 可选值                                   | 默认值  | 说明                                                       |
| :------- | :------ | :--------------------------------------- | :------ | :--------------------------------------------------------- |
| type     | String  | info / error / warn                       | info  | 类型控制 |
| closeable     | Boolean  | true/false | false | 是否关闭按钮                                                   |
| message | String | | ''   | 横幅内容                                                   |


### 事件

| 名称    | 参数       | 说明         |
| :------ | :--------- | :----------- |
| close | (e: Event) | 关闭回调 |

### Slot

| 名称    | 说明             |
| :------ | :--------------- |
| default | 任意内容插入 |
