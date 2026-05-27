# 🌟 English Buddy — 你的品牌营销英语学习伴侣

一个零成本、移动优先的 AI 英语学习应用，专为品牌营销工作者设计。

## ✨ 功能

- 📖 **智能记单词** — 100 个品牌营销工作高频词，按场景分类，语境化学习
- 🔄 **间隔重复** — SM-2 算法自动安排复习，科学对抗遗忘曲线
- 🎙️ **影子跟读** — 浏览器语音识别，AI 朗读 + 你跟读，实时发音对比
- 🌐 **翻译脚手架** — 快速翻译 + 学习模式（中英对照 + 语法解析 + 回译练习）
- 🤖 **AI 对话伴侣** — 接入 Gemini API，用你学过的词和你对话，生成工作场景对话
- 📊 **学习追踪** — 可视化进度，每日学习统计

## 🚀 快速开始

### 1. 获取 Gemini API Key（免费）

访问 [Google AI Studio](https://aistudio.google.com/apikey) 获取免费 API Key。

### 2. 部署

#### 方式一：GitHub Pages（推荐）

```bash
# 推送代码到 GitHub 仓库
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main

# 在 GitHub 仓库 Settings → Pages 启用 GitHub Pages
# Source: Deploy from a branch → main → / (root)
```

#### 方式二：本地运行

```bash
cd english-buddy
python -m http.server 8080
# 浏览器打开 http://localhost:8080
```

### 3. 开始使用

1. 打开网页，输入 API Key 或选择「跳过」先体验离线功能
2. 每天完成：复习 → 新词 → 影子跟读
3. 随时随地用翻译助手快速查词
4. 在手机上使用 Chrome/Edge 打开，添加到桌面即可像 App 一样使用

## 🛠️ 技术栈

| 能力 | 技术 | 费用 |
|------|------|------|
| AI 大脑 | Google Gemini API (gemini-2.0-flash) | 免费额度 |
| 语音识别 | Web SpeechRecognition API | 免费（浏览器内置） |
| 语音合成 | Web SpeechSynthesis API | 免费（浏览器内置） |
| 数据存储 | IndexedDB | 免费（浏览器本地） |
| 部署 | GitHub Pages / Cloudflare Pages | 免费 |

## 📱 PWA 支持

支持添加到手机主屏幕，体验接近原生 App：
- Android Chrome → 菜单 → 添加到主屏幕
- iOS Safari → 分享 → 添加到主屏幕

## 📚 词汇体系

100 个品牌营销工作高频词，按 14 个场景分类：
品牌基础 · 品牌定位 · 创意策划 · 商务会议 · 进度与时间
预算与商务 · 表达观点 · 项目执行 · 数据分析 · 数字营销
品牌建设 · 客户关系 · 市场分析 · 市场开拓

## 🗺️ 学习路径

- **阶段一（0-3 月）**：商务生存 500-800 词 + 影子跟读 + 翻译脚手架
- **阶段二（3-6 月）**：场景突破，能听懂会议大意、表达观点
- **阶段三（6 月+）**：自由表达，AI 对话，真实语料输入
