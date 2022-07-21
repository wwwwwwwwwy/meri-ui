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

### 局部加载

<demo src="./test/demo2.vue" langue="vue"  title="基本用法" desc="Loading">
</demo>

## API

### Attributes

| 名称                                    | 类型       | 可选值          | 默认值                    | 说明                                                     |
|:--------------------------------------|:---------|:-------------|:-----------------------|:-------------------------------------------------------|
| target                                | String   | -            | document.body          | Loading 需要覆盖的 DOM 节点                                   |
| fullscreen                            | boolean  | -            | true                   | 覆盖全屏                                                   |
| lock                                  | boolean  | -            | false                  | 锁住页面禁止滚动                                               |
| background                            | string   | -            | rgba(255, 255, 255, 1) | 加载背景颜色                                                 |
| progressBar                           | boolean  | -            | false                  | 是否显示进度条，`只有在服务调用才生效`                                   | 
| duration                              | number   | -            | 10                     | 加载超时时间 默认 10秒                                          | 
| lottieName/element-loading-lottieName | string   | plane / ball | plane                  | 动画显示 服务调用使用：lottieName 指令使用：element-loading-lottieName | 
| failText                              | string   | -            | 页面加载失败                 | 加载失败按钮下文案                                              | 
| loadButton                            | Function | -            | ()=>void               | 加载失败按钮回调                                               | 
