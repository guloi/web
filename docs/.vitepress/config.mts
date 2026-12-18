import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  head: [
    ['link', { rel: 'icon', href: '/logo.svg', type: 'image/svg+xml' }]
  ],
  title: "LyricPatch",
  description: "SystemUI 状态栏歌词补源、逐字与可视化动画",
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: '首页', link: '/' },
      { text: '使用说明', link: 'https://docs.kusilk.de5.net/lyricpatch.html', target: '_self' },
      { text: '动画与高亮', link: 'https://docs.kusilk.de5.net/animations.html', target: '_self' },
      { text: '文档', link: 'https://docs.kusilk.de5.net/', target: '_self' },
      { text: '下载', link: 'https://github.com/guloi/xposed-lyricPatch/releases/latest' },
      { text: 'CI 构建', link: 'https://github.com/guloi/xposed-lyricPatch/releases/tag/ci' },
      { text: '更新日志', link: 'https://github.com/guloi/xposed-lyricPatch/releases' }
    ],

    sidebar: [
      {
        text: '目录',
        items: [
          { text: '使用说明', link: 'https://docs.kusilk.de5.net/lyricpatch.html', target: '_self' },
          { text: 'JSON 格式', link: 'https://docs.kusilk.de5.net/json.html', target: '_self' },
          { text: '配置项参考', link: 'https://docs.kusilk.de5.net/config.html', target: '_self' },
          { text: '动画与高亮', link: 'https://docs.kusilk.de5.net/animations.html', target: '_self' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/guloi/xposed-lyricPatch' }
    ],

    footer: {
      message: 'LyricPatch · 给 SystemUI 状态栏歌词补源、补逐字、加动画',
      copyright: 'LSPosed 模块 · 基于 libxposed API 102'
    }
  }
})
