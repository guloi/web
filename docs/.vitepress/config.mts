import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  head: [
    ['link', { rel: 'icon', href: '/logo.svg', type: 'image/svg+xml' }],
    ['meta', { name: 'theme-color', content: '#5e7d17' }]
  ],
  title: "LyricPatch",
  description: "SystemUI 状态栏歌词补源、逐字与外观定制",
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: '首页', link: '/' },
      { text: '使用说明', link: 'https://docs-lyricpatch.kusilk.de5.net/lyricpatch.html', target: '_self' },
      { text: '动画与高亮', link: 'https://docs-lyricpatch.kusilk.de5.net/animations.html', target: '_self' },
      { text: '文档', link: 'https://docs-lyricpatch.kusilk.de5.net/', target: '_self' },
      { text: '下载', link: 'https://github.com/guloi/xposed-lyricPatch/releases/latest' },
      { text: '更新日志', link: 'https://github.com/guloi/xposed-lyricPatch/releases' }
    ],

    sidebar: [
      {
        text: '目录',
        items: [
          { text: '使用说明', link: 'https://docs-lyricpatch.kusilk.de5.net/lyricpatch.html', target: '_self' },
          { text: 'JSON 格式', link: 'https://docs-lyricpatch.kusilk.de5.net/json.html', target: '_self' },
          { text: '配置项参考', link: 'https://docs-lyricpatch.kusilk.de5.net/config.html', target: '_self' },
          { text: '动画与高亮', link: 'https://docs-lyricpatch.kusilk.de5.net/animations.html', target: '_self' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/guloi/xposed-lyricPatch' }
    ],

    sidebarMenuLabel: '菜单',
    outlineTitle: '本页目录',
    returnToTopLabel: '回到顶部',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    langMenuLabel: '切换语言',
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },
    notFound: {
      code: '404',
      title: '页面不存在',
      quote: '这个地址没有对应的页面，可能链接过期了。',
      linkLabel: '返回首页',
      linkText: '返回首页'
    },

    footer: {
      message: 'LyricPatch · 给 SystemUI 状态栏歌词补源、补逐字、加动画',
      copyright: 'LSPosed 模块 · 基于 libxposed API 102'
    }
  }
})
