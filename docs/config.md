# 配置项参考

这一页只列 `lyricpatch.json` 里的键。文件位置和写法见 [JSON 格式](/json)。

界面自己的外观选项（回弹幅度、按压弹动、底栏样式、动画速度等）存在 App 的 `ui_prefs` SharedPreferences 里，不在这个文件里。

## 写法约定

| 类型 | 写法 | 例子 |
| --- | --- | --- |
| bool | `true` / `false`，不要加引号 | `"enabled": true` |
| number | 数字，不要加引号 | `"ch_alpha": 100` |
| string | 双引号括起来 | `"word_highlight": "custom"` |
| array | 方括号，元素用逗号分隔 | `"providers": ["netease", "lrclib"]` |
| 颜色 | 字符串 `#RRGGBB` | `"highlight_color_1": "#88B028"` |
| 枚举 | 直接写字面值；可选值见各表说明 | `"ch_easing": "bounce"` |

改完后保存即生效；界面里能改的项会自动写回同一份文件。脚本函数的参数和写法见 [动画与高亮](/animations#33-脚本)。

## 总开关与保护

| 键 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `enabled` | bool | `true` | 模块总开关；关掉后所有钩子直接放行 |
| `crash_guard` | bool | `true` | SystemUI 崩溃时记录日志、自动关总开关、发通知 |

## 取词与翻译

| 键 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `providers` | array | `["netease","lrclib"]` | 歌词源顺序；支持 `netease`、`qq`、`kugou`、`lrclib`、`http:<base>` |
| `hide_instrumental` | bool | `true` | 纯音乐不显示占位歌词 |
| `translation` | bool | `true` | 显示翻译 |
| `translation_providers` | array | `["netease"]` | 翻译源顺序 |
| `machine_translation` | string | `source` | `auto` / `source` / `off` |
| `hide_empty_translation` | bool | `true` | 空翻译行不显示 |
| `hide_translation_always` | bool | `false` | 永远不显示翻译 |
| `skip_translation_for_chinese` | bool | `true` | 中文歌不请求翻译 |

## 逐字

| 键 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `parse_word_formats` | bool | `true` | 解析 yrc / TTML / 增强 LRC 等逐字格式 |
| `kugou_word_timing` | bool | `true` | 用酷狗补逐字（行数要对得上才用） |
| `estimate_word_timing` | bool | `true` | 没有逐字时按整行估算 |
| `prefer_network_word_timing` | bool | `false` | 优先联网补逐字 |
| `prefer_ttml` | bool | `true` | 补逐字时优先 TTML 源 |
| `synth_word_timing` | bool | `false` | 按行时间轴合成逐字 |
| `auto_word_timing` | bool | `true` | 自动补逐字 |
| `word_timing_max_chars` | number | `0` | 只给不超过这个字数的行补逐字，0 = 不限 |
| `word_timing_offset` | number | `0` | 逐字整体偏移（ms），对 TTML / 网易云 / QQ / 酷狗和合成逐字都生效；高亮偏慢填负数 |

## 长句滚动

| 键 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `word_scroll` | bool | `true` | 逐字模式长句滚动 |
| `word_scroll_follow` | bool | `true` | 跟着播放进度滚 |
| `word_scroll_start_pct` | number | `0` | 从行宽的百分之几开始滚 |
| `word_scroll_speed` | number | `0` | 滚动速度，0 = 自动 |
| `word_scroll_delay` | number | `500` | 开始滚动前的等待（ms） |

## 字体

| 键 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `custom_font` | bool | `false` | 启用自定义字体（由 App 用 SAF 选文件） |
| `font_name` | string | 空 | 显示用的文件名 |
| `font_stamp` | string | 空 | 文件指纹（长度#修改时间），换文件时自动重载 |
| `font_weight` | number | `400` | 字重 100–900 |

## 动画与外观

| 键 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `lyric_line_anim` | string | `fade` | `off` / `fade` / `up` / `down` / `left` / `right` / `zoom` / `bounce` / `custom:<id>`（可逗号叠加） |
| `lyric_anim_ms` | number | `260` | 行切换动画时长（内置样式） |
| `lyric_appear` | bool | `true` | 整句弹入 |
| `custom_anims` | array | `[]` | 自定义行动画，格式见 [JSON 格式](/json) |
| `word_highlight` | string | `off` | `off` / `gradient` / `pulse` / `custom` |
| `highlight_color_1` | string | `#88B028` | 已唱部分渐变起点 |
| `highlight_color_2` | string | `#C6D85A` | 已唱部分渐变终点 |
| `highlight_pulse` | number | `22` | 弹动幅度 0–60 |
| `ch_gradient` | bool | `true` | 自定义高亮是否用渐变 |
| `ch_color_1` | string | `#88B028` | 自定义高亮颜色 1 |
| `ch_color_2` | string | `#C6D85A` | 自定义高亮颜色 2 |
| `ch_monet` | bool | `false` | 莫奈取色：用壁纸的 Material You 主色 / 三色填充颜色 1、颜色 2 |
| `ch_alpha` | number | `100` | 自定义高亮不透明度 0–100 |
| `ch_pulse` | number | `22` | 自定义高亮弹动幅度 0–60 |
| `ch_easing` | string | `bounce` | 自定义高亮弹动曲线（预设 / bezier / expr） |
| `ch_bezier` | array | `[]` | 曲线为 bezier 时的控制点 |
| `ch_exprs` | array | `[]` | 曲线为 expr 时的表达式 |
| `ch_expr_mode` | string | `avg` | 表达式合成方式 avg / add / mul |
| `ch_script` | bool | `false` | 用脚本按词控制高亮 |
| `ch_script_alpha` | string | `1` | 透明度脚本（0~1），可用 t / i / n |
| `ch_script_mix` | string | `0` | 颜色混合脚本（旧版，兼容用） |
| `ch_script_code` | string | 空 | 高亮脚本：多行赋值，控制 alpha / mix / hue / light，可用 t / i / n / p |
| `lyric_bg` | string | `off` | 未高亮文字颜色：`off` / `solid` / `gradient` |
| `lyric_bg_color_1` | string | `#000000` | 未高亮颜色 1 |
| `lyric_bg_color_2` | string | `#000000` | 未高亮颜色 2（渐变时用） |
| `lyric_bg_alpha` | number | `30` | 未高亮颜色的不透明度 0–100 |
| `lyric_bg_radius` | number | `12` | 歌词背景圆角 0–24 |
| `translation_color_custom` | bool | `false` | 状态栏翻译副标题使用自定义颜色 |
| `translation_color` | string | `#FFFFFF` | 翻译副标题颜色 |
| `translation_alpha` | number | `100` | 翻译副标题不透明度 0–100 |

## 过滤与调试

| 键 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `app_whitelist` | array | `[]` | 只在列出的应用里生效 |
| `app_blacklist` | array | `[]` | 跳过列出的应用 |
| `log_level` | string | `info` | `silent` / `info` / `debug` / `verbose` |
| `debug_log` | bool | `false` | 旧开关，仍兼容 |
