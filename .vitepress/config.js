const pkg = require('../package.json');
const { packagesNav, packagesSidebar } = require('./utils/createPackagesDocs');
const { guideNav, guideSidebar } = require('./utils/createGuideDocs');
module.exports = {
  title: 'Meri UI',
  lang: 'zh-CN',
  description: '下一代前端开发与构建工具',
  base: '/meri-plus/',
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: './logo.svg' }]],
  themeConfig: {
    repo: pkg.repository,
    logo: './logo.svg',
    docsBranch: 'main',
    // 上次更新时间
    lastUpdated: '最近更新于',
    // 上一个&下一个
    prevLinks: true,
    nextLinks: true,
    // algolia搜索
    algolia: {
      apiKey: 'b573aa848fd57fb47d693b531297403c',
      indexName: 'vitejs',
      searchParameters: {
        facetFilters: ['tags:cn']
      }
    },
    // 广告
    // carbonAds: {
    //   carbon: 'CEBIEK3N',
    //   placement: 'vitejsdev'
    // },
    nav: [
      guideNav,
      packagesNav,
      {
        text: '相关链接',
        items: [
          {
            text: 'Twitter',
            link: 'https://twitter.com/vite_js'
          },
          {
            text: 'Discord Chat',
            link: 'https://chat.vitejs.dev'
          },
          {
            text: 'Awesome Vite',
            link: 'https://github.com/vitejs/awesome-vite'
          },
          {
            text: 'Dev.to 社区',
            link: 'https://dev.to/t/vite'
          },
          {
            text: 'Rollup 插件兼容',
            link: 'https://vite-rollup-plugins.patak.dev/'
          },
          {
            text: '更新日志',
            link: 'https://github.com/vitejs/vite/blob/main/packages/vite/CHANGELOG.md'
          }
        ]
      }
    ],
    sidebar: {
      '/guide/': guideSidebar,
      '/packages/': packagesSidebar,
    }
  },
}