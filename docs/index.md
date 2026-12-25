---
layout: home

hero:
  name: "LyricPatch"
  text: "状态栏歌词补源与逐字"
  tagline: 给 DerpFest v17 的 SystemUI 状态栏歌词补上逐字染色、翻译和外观定制。
  image:
    src: /logo.svg
    alt: LyricPatch
  actions:
    - theme: brand
      text: 下载最新版
      link: https://github.com/guloi/xposed-lyricPatch/releases/latest
    - theme: alt
      text: 使用说明
      link: https://docs-lyricpatch.kusilk.de5.net/lyricpatch.html
      target: _self
    - theme: alt
      text: CI 构建
      link: https://github.com/guloi/xposed-lyricPatch/releases/tag/ci

features:
  - title: 逐字染色
    details: 有 yrc / TTML 逐字歌词时按字高亮，渐变起止色、弹动幅度、没唱到的字色都能单独调；没有真逐字也能按行估算，不会只剩一整句死歌词。
  - title: 行切换动画
    details: 淡入、上滑、下滑、左右滑、缩放、弹入之外，还能自己写动画：位移、缩放、旋转、透明度、时长、缓动、延迟、轴心，多条可以叠在一起播。
  - title: 多源取词
    details: 网易云、QQ 音乐、酷狗、LRCLIB 并行查询、按顺序兜底，优先拿真逐字，拿不到再退回普通 LRC；也能接音理 / lyricon 之类的本地 HTTP 源。
  - title: 翻译
    details: 用歌词源自带的译文，或者设备端模型 / 联网机翻；中文歌默认不请求翻译，免得多出一行对不上的残影。
  - title: 长句滚动
    details: 逐字模式下的长句不再被状态栏裁掉，按播放进度慢慢滚。
  - title: 崩溃保护
    details: SystemUI 崩了会记日志、自动关总开关、发通知；下次打开 App 直接看崩溃记录，不会一直重启一直崩。
---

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
- 所有配置存在 App 里，SystemUI 通过 ContentProvider 只读拿配置，改完即生效。

详细说明看 [使用说明](https://docs-lyricpatch.kusilk.de5.net/lyricpatch.html)，键名和默认值看 [配置项参考](https://docs-lyricpatch.kusilk.de5.net/config.html)。

## 兼容性

- 只在 **DerpFest v17** 上测过，依赖系统里的 `LyricSourceFactory` / `LyricTextView`。
- 需要 LSPosed（或兼容的 Xposed 框架），作用域只勾 SystemUI。
- 功能开关全关时，模块不介入任何一步，SystemUI 行为跟没装一样。
