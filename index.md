---
home: true
heroImage: /logo.svg
heroText: Meri UI
tagline: 一套基于「梅里雪山」设计系统的 Vue3 组件库
actionText: 开始
actionLink: /guide/
altActionText: 了解更多
altActionLink: /guide/why
features:
- title: 简洁至上
  details: 以 Markdown 为中心的项目结构，以最少的配置帮助你专注于写作。
- title: Vue驱动
  details: 享受 Vue + webpack 的开发体验，在 Markdown 中使用 Vue 组件，同时可以使用 Vue 来开发自定义主题。
- title: 高性能
  details: VuePress 为每个页面预渲染生成静态的 HTML，同时在页面被加载的时候，将作为 SPA 运行。
footer: Meri UI · Made by Persagy
---
<script setup>
import fetchReleaseTag from './.vitepress/utils/fetchReleaseTag.js'
fetchReleaseTag()
</script>