# JSON 格式

> 动画字段、缓动曲线、叠加规则和逐字高亮脚本的完整说明见 [动画与高亮](/animations)。

App 里所有设置最后都落在 `lyricpatch.json`。这一页讲文件的写法、`custom_anims` 的字段和导入导出规则。键名的完整列表见 [配置项参考](/config)。

## 配置文件 `lyricpatch.json`

- **位置**：App 私有目录 `/data/user/0/com.lyricpatch/files/lyricpatch.json`。SystemUI 侧的模块通过 ContentProvider 只读，不直接碰文件。
- **结构**：扁平 JSON，值用原生类型——开关是 `true` / `false`，数字是 number，列表是数组，其余是字符串。
- **保存**：先写 `.tmp` 再 rename，SystemUI 不会读到半截文件；改完即生效，不用重启。
- **兼容旧格式**：嵌套的 `{"values":{...}}`、顶层字符串键值、旧版 `lyricpatch.conf` 都能读，下次保存统一重写成扁平 JSON。

一个最小的例子：

```json
{
  "enabled": true,
  "crash_guard": true,
  "providers": ["netease", "lrclib"],
  "translation": true,
  "word_highlight": "pulse",
  "highlight_color_1": "#88B028",
  "highlight_color_2": "#C6D85A",
  "highlight_pulse": 22,
  "lyric_line_anim": "custom:1",
  "custom_anims": [],
  "log_level": "info"
}
```

## `custom_anims`：自定义行动画

数组，每个元素是一条动画：

| 字段 | 类型 | 范围 | 说明 |
| --- | --- | --- | --- |
| `id` | number | ≥ 1 | 唯一；`lyric_line_anim` 写 `custom:<id>` 引用它 |
| `name` | string | — | 显示名，行切换动画里按名字选 |
| `dx` | number | -100 ~ 100 | 起始左右位移，相对自身宽度（%） |
| `dy` | number | -100 ~ 100 | 起始上下位移，相对自身高度（%） |
| `scale` | number | 40 ~ 160 | 起始缩放（%），100 为原尺寸 |
| `alpha` | number | 0 ~ 100 | 起始不透明度（%） |
| `rotation` | number | -30 ~ 30 | 起始旋转角度 |
| `ms` | number | 80 ~ 1200 | 时长（毫秒） |
| `easing` | string | `bounce` / `overshoot` / `decel` / `ease-out` / `linear` / `ease-in` / `ease-in-out` / `sine` / `elastic` / `back` / `circular` / `bezier` / `expr` | 缓动，`bezier` 用自定义曲线，`expr` 用表达式 |
| `delay` | number | 0 ~ 600 | 换行后延迟多久开始（毫秒） |
| `pivotX` | number | 0 ~ 100 | 缩放 / 旋转的水平轴心（%），50 是中心 |
| `pivotY` | number | 0 ~ 100 | 缩放 / 旋转的垂直轴心（%） |
| `bezier` | array | 4 个 0~1（y 可超出） | `easing` 为 `bezier` 时的控制点 [x1,y1,x2,y2] |
| `exprs` | array | ≤ 8 条 | `easing` 为 `expr` 时的表达式列表 |
| `exprMode` | string | `avg` / `add` / `mul` | 多条表达式的合成方式 |

两条动画的例子：

```json
"custom_anims": [
  {
    "id": 1,
    "name": "从左滑入",
    "dx": -60,
    "dy": 0,
    "scale": 90,
    "alpha": 0,
    "rotation": 0,
    "ms": 300,
    "easing": "bounce"
  },
  {
    "id": 2,
    "name": "透明旋转进场",
    "dx": 0,
    "dy": 20,
    "scale": 100,
    "alpha": 0,
    "rotation": 8,
    "ms": 260,
    "easing": "overshoot"
  }
]
```

配好之后把 `lyric_line_anim` 设成 `custom:1` 就生效。

App 里的编辑器是独立页面，预览固定在顶部：示例歌词会按参数循环播放，直接在预览框里拖文字改位移、拖圆点改轴心；缓动曲线也能拖控制点，选「自定义曲线」后控制点会写进 `bezier`，选「表达式」则写进 `exprs` / `exprMode`。

### 叠加多条

想同时播几条，把 `lyric_line_anim` 写成 `custom:11,12,13`（逗号分隔，按顺序叠）：

```json
"custom_anims": [
  { "id": 11, "name": "叠加1：位移与透明（底子）", "dx": 0, "dy": 35, "scale": 100, "alpha": 0, "rotation": 0, "ms": 350, "easing": "ease-out" },
  { "id": 12, "name": "叠加2：缩放与旋转（灵魂）", "dx": 0, "dy": 0, "scale": 75, "alpha": 100, "rotation": -8, "ms": 500, "easing": "overshoot" },
  { "id": 13, "name": "叠加3：横向微震（点缀）", "dx": -20, "dy": 0, "scale": 100, "alpha": 100, "rotation": 0, "ms": 450, "easing": "bounce" }
]
```

```json
"lyric_line_anim": "custom:11,12,13"
```

叠加规则：每层保留自己的 `ms`、`delay` 和 `easing`，各层从自己的延迟开始计时，总时长取最晚结束的一层；位移、旋转相加，缩放、透明度相乘。

App 的「叠加」页可以勾选多条直接看叠加后的整体效果，每一层都能就地打开编辑器改，改完再回来继续看。

不写 JSON 也行：设置 → 动画 → 叠加自定义动画，在勾选对话框里选好多条即可。

## 导入 / 导出

- **App 里**：设置 → 动画 → 自定义动画，打开独立编辑器；列表里的「添加动画」负责新建，「JSON / 导入 / 导出」分别用于直接编辑或文件交换。
- **导入**接受三种写法：数组、单个对象、`{"anims":[...]}`；**导出**固定是数组。
- **整套配置**的备份在 设置 → 模块 → 其他设置 → 导入配置 / 导出配置（zip / JSON）。

::: info 注意
页面里的 `custom_anims` 示例带键名，不能整段直接导入。只导入数组内容（`[ ... ]` 那一段），或者在 App 里选中数组再导入。
:::

## 颜色

所有颜色字段都用 `#RRGGBB`（例如 `#88B028`）。

## 脚本里的换行与反斜杠

- 编辑框里真正换的行，在 JSON 中会写成 `\n` 转义；读取后还原成真正的换行。
- 脚本里如果写的是字面量反斜杠 + `n`（两个字符），App 保存时会写成 `\\n`，读回来仍然是这两个字符，**不会被当成换行符**。
- 手改 JSON 时要按 JSON 规则：`\n` 是换行，想要字面量 `\n` 必须写 `\\n`。旧版 key=value 配置不按 Properties 反转义，反斜杠保持原样。
