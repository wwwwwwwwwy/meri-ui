---
index: 0
text: Loading 加载
sidebarDepth: 2
---

# Loading 加载

加载数据时显示动效

### 全局加载

<demo src="./test/demo.vue" langue="vue"  title="基本用法" desc="Loading">
</demo>

### 自定义配置

<demo src="./test/demo2.vue" langue="vue"  title="基本用法" desc="Loading">
</demo>

## API

### Attributes

| 名称          | 类型       | 可选值        | 默认值           | 说明                                       |
|:------------|:---------|:-----------|:--------------|:-----------------------------------------|
| target      | String   | -          | document.body | Loading 需要覆盖的 DOM 节点                     |
| fullscreen  | boolean  | -          | false         | 覆盖全屏v-loading 指令中的 fullscreen 修饰符        |
| lock        | boolean  | -          | false         | 是否支持滚动同 v-loading 指令中的 lock 修饰符          |
| progressBar | boolean  | -          | false         | 是否显示进度条,同 v-loading 指令中的 progressBar 修饰符 | 
| icon        | string   | plane/ball | plane         | 是否显示进度条,同 v-loading 指令中的 progressBar 修饰符 | 
| reload      | Function | -          | -             | 加载失败按钮函数                                 | 
