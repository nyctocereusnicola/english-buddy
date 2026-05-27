# 🌟 English Buddy — 英语学习伴侣

一个零成本、移动优先的 AI 英语学习应用，多 AI 引擎可选。

## ✨ 功能

- 📖 **智能记单词** — 100 个商务工作高频词，按场景分类，语境化学习
- 🔄 **间隔重复** — SM-2 算法自动安排复习，科学对抗遗忘曲线
- 🎙️ **影子跟读** — 浏览器语音识别，AI 朗读 + 你跟读，实时发音对比
- 🌐 **翻译脚手架** — 快速翻译 + 学习模式（中英对照 + 语法解析 + 回译练习）
- 🤖 **AI 学习伴侣** — 多 AI 引擎接入，用你学过的词生成对话
- 📊 **学习追踪** — 可视化进度，每日学习统计

## 🧠 AI 引擎

| 引擎 | 国内访问 | 英文质量 | 免费额度 | 获取 Key |
|------|:---:|:---:|:---:|---|
| DeepSeek | ✅ | ⭐⭐⭐⭐ | ✅ | platform.deepseek.com |
| 通义千问 | ✅ | ⭐⭐⭐⭐⭐ | ✅ | dashscope.console.aliyun.com |
| 智谱GLM | ✅ | ⭐⭐⭐⭐ | ✅ | open.bigmodel.cn |
| Gemini | ❌ 需翻墙 | ⭐⭐⭐⭐⭐ | ✅ | aistudio.google.com |

> 💡 **关于中式英语**：通义千问和 DeepSeek 的英文输出都很地道，尤其通义千问由阿里出品，英文质量与国际模型相当。可以在设置里随时切换引擎对比。

## 🚀 快速开始

### 1. 获取 AI API Key

推荐 **DeepSeek**（国内首选）或 **通义千问**（英文最地道）：
- DeepSeek: https://platform.deepseek.com/api_keys
- 通义千问: https://dashscope.console.aliyun.com/apiKey
- 智谱GLM: https://open.bigmodel.cn/usercenter/apikeys

### 2. 部署

#### 方式一：GitHub Pages（推荐）

```bash
git init && git add . && git commit -m "English Buddy"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
# 在 GitHub 仓库 Settings → Pages 启用
```

#### 方式二：本地运行

```bash
cd english-buddy
python -m http.server 8080
```

### 3. 开始使用

1. 打开网页，选择 AI 引擎 → 输入 API Key
2. 每天完成：复习 → 新词 → 影子跟读
3. 用手机 Chrome/Edge 打开，添加到桌面像 App 使用

## 🛠️ 技术栈

| 能力 | 技术 | 费用 |
|------|------|------|
| AI 引擎 | DeepSeek / 通义千问 / 智谱 / Gemini API | 免费额度 |
| 语音识别 | Web SpeechRecognition API | 免费（浏览器内置） |
| 语音合成 | Web SpeechSynthesis API | 免费（浏览器内置） |
| 数据存储 | IndexedDB | 免费（浏览器本地） |
| 部署 | GitHub Pages | 免费 |

## 📚 词汇体系

100 个商务工作高频词，按 14 个场景分类：
品牌基础 · 品牌定位 · 创意策划 · 商务会议 · 进度与时间
预算与商务 · 表达观点 · 项目执行 · 数据分析 · 数字营销
品牌建设 · 客户关系 · 市场分析 · 市场开拓

## 🗺️ 学习路径

- **阶段一（0-3 月）**：商务生存 500-800 词 + 影子跟读 + 翻译脚手架
- **阶段二（3-6 月）**：场景突破，能听懂会议大意、表达观点
- **阶段三（6 月+）**：自由表达，AI 对话，真实语料输入
