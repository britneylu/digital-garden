# My Digital Garden（数字花园）  
在线逛逛：[https://britneylu.github.io/digital-garden/](https://britneylu.github.io/digital-garden/)

欢迎来到我的 **数字小花园** 
这里不是高冷的知识库，而是我随手种下的碎片和灵感：  

- 我追过的 **电视剧 / 电影 / 综艺**  
- 触动我的 **文案句子**（中英文对照，双倍感动）  
- 让我念念不忘的 **美食**  
- 无限循环的 **音乐**
- 记录心情的 **照片墙**（小片段 / 小回忆）

## 项目简介  
这是一个轻量级的网页项目，用 **HTML + CSS + JS** 完成：  
- **零框架**，纯手工搭建（好吧 GPT 老师确实帮了一点点）  
- **简洁清爽**，加载飞快
- **随缘更新**，想到什么写什么 

就像一块小院子：今天种点番茄，明天撒些花籽，慢慢生长   

## 小语  
> Own lane, own race, own pace.  
> 慢慢走，慢慢种。🌸

## 文件结构

直接打开 `index.html`（中文）或 `index-en.html`（英文）即可预览，无需构建。

| 想修改的内容 | 文件位置 |
| --- | --- |
| 页面结构、关于本站、美食笔记、照片墙内容 | `index.html` 和 `index-en.html` |
| 影视、文案、音乐收藏 | `static/data/` 下的 `movies.js`、`quotes.js`、`music.js` |
| 全站配色、页头、导航、页脚 | `static/css/style.css` |
| 共用按钮、评分、筛选 | `static/css/cards.css` 和 `static/js/card-filters.js` |
| 各模块的样式和交互 | `static/css/` 和 `static/js/` 中对应的文件 |
| Spotify 浮动播放器 | `static/css/player.css` 和 `static/js/player.js` |
| 图片和像素图标 | `static/images/` |

两种语言共用收藏数据。需要翻译的字段使用 `localized("中文", "English")`，相同的字段直接写一次。文案的 `zh` 和 `en` 会同时展示。

两个页面都用 `defer` 按顺序加载脚本。添加模块时，先加载共用函数和数据，再加载使用它们的交互脚本。
