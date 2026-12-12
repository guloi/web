# 使用说明

LyricPatch 是一个 LSPosed 模块，给 **DerpFest v17** 的状态栏歌词补上取词、逐字、翻译和外观。

::: warning 测试使用
当前只针对 **DerpFest v17 giuliac-Official-Stable(20261116)** 验证过。其他 ROM、其他版本、后续 nightly 都没测，不保证能用；装之前先确认你的系统版本。
:::

## 安装

1. 从 [Releases](https://github.com/guloi/xposed-lyricPatch/releases) 下载最新的 `LyricPatch-<版本>-<构建号>.apk`。
2. 安装后到 LSPosed 里启用模块，作用域只勾 **SystemUI**。
3. 重启 SystemUI（或重启手机）。状态栏出现歌词就说明生效了。

> 只支持带状态栏歌词入口的 SystemUI（`LyricSourceFactory` / `LyricTextView`）。实测版本是 DerpFest v17 giuliac-Official-Stable(20261116)；不支持的系统会在日志里直接说找不到类，不会乱挂钩子。

## 功能

### 歌词源

- 网易云、QQ 音乐、酷狗、LRCLIB，按顺序兜底。
- 优先逐字歌词（yrc / TTML），没有逐字再退回普通 LRC。
- 翻译：源里的 `tlyric`，或 ROM 自带的设备端模型 / 联网机翻。

### 逐字高亮

- 已唱部分染成渐变，非逐字歌词整句染色。
- 渐变起止色可以自己取色，弹动幅度 0–60% 可调。
- 没唱到的那部分字可以单独配色（未高亮颜色），单色或渐变都行。

### 外观

- 自定义字体（支持 SAF 选文件）、字重。
- 行切换动画：关闭 / 淡入 / 上滑 / 下滑 / 左滑 / 右滑 / 缩放 / 弹入。
- 自定义动画：位移、缩放、透明度、旋转、时长、缓动都能调，可以加多条，也能直接编辑或导入 JSON。

### 崩溃保护

SystemUI 崩溃时：

- 记录崩溃日志；
- 自动关掉总开关，防止重启后继续崩；
- 发一条通知；
- 下次打开 App 或切回来时弹出日志，可以复制。

调试里可以关掉这个功能。

## 常见问题

**歌词不出来？**

先看首页的「模块状态」和「SystemUI 侧」是不是已连接；没连上就检查 LSPosed 作用域和 SystemUI 有没有重启。

**崩了？**

崩溃保护会自动关掉总开关。打开 App 看崩溃记录，或到 `adb logcat | grep -i lyricpatch` 抓日志。

**换歌后翻译残留？**

已在 hook 里处理；如果还出现，带上日志反馈。
