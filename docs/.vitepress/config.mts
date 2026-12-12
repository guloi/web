import { defineConfig } from 'vitepress'

export default defineConfig({
  head: [
    ['link', { rel: 'icon', href: '/logo.svg', type: 'image/svg+xml' }]
  ],
  title: "LyricPatch",
  description: "SystemUI 状态栏歌词补源与逐字",
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: '首页', link: '/' },
      { text: '使用说明', link: 'https://docs.kusilk.de5.net/lyricpatch.html' },
      { text: '文档', link: 'https://docs.kusilk.de5.net/' },
      { text: '下载', link: 'https://github.com/guloi/xposed-lyricPatch/releases/latest' },
      { text: 'CI 构建', link: 'https://github.com/guloi/xposed-lyricPatch/releases/tag/ci' }
    ],

    sidebar: [
      {
        text: '目录',
        items: [
          { text: '使用说明', link: 'https://docs.kusilk.de5.net/lyricpatch.html' },
          { text: 'JSON 格式', link: 'https://docs.kusilk.de5.net/json.html' },
          { text: '配置项参考', link: 'https://docs.kusilk.de5.net/config.html' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/guloi/xposed-lyricPatch' }
    ]
  }
})
