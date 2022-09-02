---
slideIndex: 0
slideChildrenIndex: 1
text: 快速开始
sidebarDepth: 2
---


# 快速开始

本节将介绍如何在项目中使用 Meri Plus。

## 用法

### 完整引入

如果你对打包后的文件大小不是很在乎，那么使用完整导入会更方便。

```typescript
// main.ts
import { createApp } from 'vue'
import App from './App.vue'
import meri from "meri-plus"
import "meri-plus/theme/index.css"

createApp(App).use(meri).mount('#app')
```


### 按需导入

您需要使用额外的插件来导入要使用的组件(推荐)。

首先你需要安装 `vite-plugin-imp`. 这款插件

```shell
npm install -D vite-plugin-imp
```

然后把下列代码插入到你的 `Vite` 的配置文件中。

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vitePluginImp from 'vite-plugin-imp'

export default defineConfig({
  plugins: [
    vue(),
    vitePluginImp({
      libList: [
        {
          libName: 'meri-plus',
          camel2DashComponentName: false,
          style(name) {
            return `meri-plus/styles/${name.toLowerCase()}/index.css`
          }
        },
      ]
    })
  ]
})

```