---
index: 0
text: 对话框 Modal
sidebarDepth: 2
componentIndex: 2
---

# 对话框 Modal

常见状态的 Modal

## 演示

### 二次确认弹窗 info/error

<demo src="./test/type1.vue" langue="vue"  title="type等于info和error是二次弹窗，可不要标题，也可以自定义底部" desc="宽度固定不用设置宽度">
</demo>

### 插槽用法 header/content/footer

<demo src="./test/type4.vue" langue="vue"  title="底部也是完全开放式的插槽" desc="底部内容自己插入">
</demo>

### 居中对话框 deafult

<demo src="./test/type2.vue" langue="vue"  title="" desc="默认弹出对话框的一些设置">
</demo>

### 默认对话框 deafult

<demo src="./test/type3.vue" langue="vue"  title="" desc="水平垂直居中弹出对话框的一些设置">
</demo>

### 隐藏 footer 的情况 deafult

<demo src="./test/footer.vue" langue="vue"  title="修改footer 属性，不显示footer部分内容" desc="不需要底部操作按钮时使用">
</demo>

### 全屏弹窗 full

<demo src="./test/type.vue" langue="vue"  title="全屏" desc="宽度固定不用设置宽度">
</demo>

### 弹窗嵌套二次确认对话弹框

<demo src="./test/type5.vue" langue="vue"  title="多弹窗嵌套" desc="因为多个弹窗可能出现嵌套的情况，为了保证z-index 正常，需要把子弹窗放置到插槽内部">
</demo>

### 手动进行关闭

<demo src="./test/type6.vue" langue="vue"  title="关闭控制权移交到开发，不自动进行关闭" desc="可能出现关闭弹窗二次确认的情况，点击顶部×或取消不直接进行关闭，由用户自己通过visible 的值进行控制">
</demo>

### API

| 名称             | 类型    | 可选值                                      | 默认值            | 说明                                          |
| :--------------- | :------ | :---------------------------------------- | :---------------- | :------------------------------------------ |
| type             | String  | info \| error\| deafult \| full           | info              | 类型控制                                                 |
| closeable        | Boolean | true \| false                             | false             | 是否隐藏X图标                                               |
| autoClose        | Boolean | true \| false                  | true              | 是否自动关闭弹窗               |
| v-model:visible  | Boolean | true \| false                  | 默认关闭           | 弹窗的打开和开起                                         |
| title            | String  | ''                          | 默认值为空          | 弹窗标题                                                 |
| titleOverflow    | Boolean | true \| false                  | true              | 弹窗标题超过一行部分是否...展示 false 为换行             |
| align-center     | Boolean | true \| false                  | true             | 弹窗水平垂直对齐 默认高度元素撑开，height优先级最高                            |
| width            | Number  | number                      | 640               | deafult 类型弹窗的自定义宽度                             |
| height           | Number  | number                      | 580               | deafult 类型弹窗的自定义高度                             |
| maxWidth         | Number  | number                      | 640               | deafult 类型弹窗最大宽度设置                             |
| maxHeight        | Number  | number                      | 0                 | deafult 类型弹窗最大高度设置                             |
| content          | String  | ''                          | 默认值为空          | 二次弹窗内容                                             |
| escable          | Boolean | true \| false                  | true              | 是否支持按键 esc 关闭                                    |
| topY             | Number/String  | px \| %                  | %                 | 距离顶部距离，设置弹框水平垂直时number格式生效                                             |
| zIndex           | Number  | 大于 0                      | 组件计算的zIndex    | 层级                                                     |
| footer           | Boolean | true \| false                  | true              | type 类型为 deafult 时，false不展示底部操作按钮，有插槽footer时不生效 |
| modalClassName   | String  | ''                          | ''                | 背景蒙层自定义的 className                               |
| contentClassName | String  | ''                          | ''                | 内容区域自定义类名                                       |
| needScrollbar | Boolean  | true \| false                          | true                | 是否使用组件滚动条                                       |
| scrollbarAttrs | ScrollbarProps  | ScrollbarProps                          | {}                | 滚动条属性和方法                                       |

### Events

| 名称   | 参数       | 说明                                         |
| :----- | :--------- | :------------------------------------------- |
| close  | (e: Event) | 关闭图标点击回调                             |
| cancel | (e: Event) | 取消按钮点击回调                   |
| submit | (e: Event) | 确定按钮点击回调                             |

### Slot

| 名称    | 说明         |
| :------ | :----------- |
| header | Modal标题区自定义 |
| content | Modal内容区自定义 |
| footer | Modal按钮操作区自定义 |
