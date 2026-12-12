import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "LyricPatch",
  description: "SystemUI 状态栏歌词补源与逐字",
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '使用说明', link: '/lyricpatch' },
      {
        text: '文档',
        items: [
          { text: 'JSON 格式', link: '/json' },
          { text: '配置项参考', link: '/config' }
        ]
      },
      { text: '下载', link: 'https://github.com/guloi/xposed-lyricPatch/releases' }
    ],

    sidebar: [
      {
        text: '目录',
        items: [
          { text: '使用说明', link: '/lyricpatch' },
          { text: 'JSON 格式', link: '/json' },
          { text: '配置项参考', link: '/config' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/guloi/xposed-lyricPatch' }
    ]
  }
})
