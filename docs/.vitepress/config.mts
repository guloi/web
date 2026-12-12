import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "LyricPatch",
  description: "SystemUI 状态栏歌词补源与逐字",
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '使用说明', link: '/lyricpatch' },
      { text: '下载', link: 'https://github.com/guloi/xposed-lyricPatch/releases' }
    ],

    sidebar: [
      {
        text: '目录',
        items: [
          { text: '使用说明', link: '/lyricpatch' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/guloi/xposed-lyricPatch' }
    ]
  }
})
