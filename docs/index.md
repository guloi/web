---
layout: home

hero:
  name: "LyricPatch"
  text: "状态栏歌词，补全每一个字"
  tagline: 给 DerpFest v17 的 SystemUI 状态栏歌词补上多源取词、真逐字、翻译和可视化动画编辑器；不改播放器，不碰音频，改完即生效。
  image:
    src: /logo.svg
    alt: LyricPatch
  actions:
    - theme: brand
      text: 下载最新版
      link: https://github.com/guloi/xposed-lyricPatch/releases/latest
    - theme: alt
      text: 使用说明
      link: https://docs.kusilk.de5.net/lyricpatch.html
      target: _self
    - theme: alt
      text: 动画与高亮
      link: https://docs.kusilk.de5.net/animations.html
      target: _self

features:
  - title: 可视化动画编辑器
    details: 独立编辑页面，顶部固定预览；拖预览文字改位移、拖圆点改轴心、拖曲线改缓动，支持贝塞尔、表达式和多条叠加，添加动画不再进弹窗。
  - title: 自定义逐字高亮
    details: 渐变或单色、两个颜色、不透明度、弹动幅度和弹动曲线都能调；还能用逐词脚本控制每个字的透明度、混色和色相，独立页面里实时预览。
  - title: 逐字染色与长句滚动
    details: 有 yrc / TTML 真逐字时按字高亮，没有就按行估算；长句不再被状态栏裁掉，能跟播放进度滚，逐字偏移和字数上限也能单独调。
  - title: 多源取词
    details: 网易云、QQ 音乐、酷狗、LRCLIB 并行查询、按顺序兜底；也能接音理 / lyricon 之类的本地 HTTP 源，取词失败自动重试三次。
  - title: 翻译
    details: 优先用歌词源自带的译文，缺了再按翻译源对齐补一份；中文歌默认跳过，机器翻译可跟随 ROM、源优先或关闭。
  - title: 崩溃保护
    details: SystemUI 崩溃会记日志、自动关掉总开关、发通知；下次打开 App 就能看到崩溃记录，不会陷入重启—崩溃循环。
---

## 动画编辑器

设置 → 动画 → 自定义动画，打开独立编辑器：

- 顶部固定预览和播放控制，参数分为「位移 / 外观 / 时间 / 缓动」四页；
- 预览框里直接拖文字改位移、拖圆点改轴心，缓动曲线拖控制点会自动写入贝塞尔；
- 表达式可以写多条，按平均 / 相加 / 相乘合成；
- 列表里点「添加动画」新建，保存时才会写入；「叠加」页可勾选多条一起播放并整体预览；
- 自定义逐字高亮同样是独立页面，预览固定、配置区上下滚动，可导出 / 导入 JSON 或脚本。

详细字段、缓动和脚本语法见 [动画与高亮](https://docs.kusilk.de5.net/animations.html)。

## 三步开始

1. 从 [Releases](https://github.com/guloi/xposed-lyricPatch/releases) 下载最新的 `LyricPatch-<版本>-<构建号>.apk`，装到手机上。
2. 打开 LSPosed，启用「歌词补丁」，作用域只勾 **SystemUI**。
3. 重启 SystemUI（或重启手机）。状态栏出现歌词就说明生效了。

::: warning 测试范围
只针对 **DerpFest v17 giuliac-Official-Stable(20261116)** 验证过。其它 ROM 和版本没测过；SystemUI 结构对不上时，模块会在日志里直接说找不到类，不会乱挂钩子。
:::

## 它改了什么

LyricPatch 是 LSPosed 模块，不碰音频、不改播放器，只在 SystemUI 取歌词那一步接进来：

- 原来的歌词源取不到词、只给整行 LRC 时，由模块补上取词、逐字和翻译；
- 取到的歌词仍然交给 ROM 自己的 `LyricResponseParser` 渲染，所以状态栏的排版、点击、通知栏联动都还是系统原来那套；
- 所有配置存在 App 里，SystemUI 通过 ContentProvider 只读拿配置，改完即生效；
- 动画、逐字高亮和配置 JSON 都在 App 里单独编辑，不需要重启。

详细说明看 [使用说明](https://docs.kusilk.de5.net/lyricpatch.html)，键名和默认值看 [配置项参考](https://docs.kusilk.de5.net/config.html)。

## 兼容性

- 只在 **DerpFest v17** 上测过，依赖系统里的 `LyricSourceFactory` / `LyricTextView`。
- 需要 LSPosed（或兼容的 Xposed 框架），作用域只勾 SystemUI。
- 功能开关全关时，模块不介入任何一步，SystemUI 行为跟没装一样。
