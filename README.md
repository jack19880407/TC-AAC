# TC-AAC 辅助沟通系统

![Version](https://img.shields.io/badge/version-2.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

**TC-AAC** (Tom Case Augmentative and Alternative Communication) 是一款专为特殊需求儿童设计的辅助沟通系统，帮助自闭症、语言发育迟缓等有沟通障碍的儿童通过符号进行表达和交流。

---

## 🎯 适用人群

- **自闭症儿童 (Autism)**
- **语言发育迟缓儿童 (Developmental Delay)**
- **听力障碍儿童 (Hearing Impairment)**
- **其他有沟通障碍的儿童 (Other Communication Disabilities)**

---

## ✨ 核心功能

### 📌 符号沟通板
- **200+ 符号图标**，涵盖 16 个生活常用分类
- 大尺寸触摸目标 (80px+)，适合儿童操作
- 支持符号组合成句子进行表达

### 🧠 智能上下文预测
根据已选符号自动推荐相关类别：

| 输入关键词 | 智能推荐 |
|-----------|---------|
| "吃" | 食物分类 |
| "喝" | 饮料分类 |
| "去" | 地点分类 |
| "和" | 人物分类 |
| "很" | 情绪分类 |
| "玩" | 动作/动物分类 |

### 🔊 语音朗读
- 内置 Web Speech API 中文语音合成
- 点击即可朗读当前句子
- 适合语言康复训练

### 📱 便捷对话窗口
- 可拖动定位
- 可调整大小
- 可收起/展开
- 消息历史记录

### 🎮 训练学习模式

| 训练名称 | 训练内容 |
|---------|---------|
| 看图选含义 | 显示符号，选择正确含义 |
| 选符号说话 | 显示含义，选择正确符号 |
| 听句子填空 | 播放句子，选择正确词语 |
| 模拟对话 | 与 AI 进行情景对话 |

### 📊 成长追踪
- 记录训练完成情况
- 统计正确率变化
- 追踪学习进度

---

## 📂 符号分类

| 分类 | 图标 | 数量 | 说明 |
|------|------|------|------|
| 基础 | 🏠 | 20 | 常用代词、连词、副词 |
| 食物 | 🍎 | 29 | 水果、主食、零食等 |
| 饮料 | 🥤 | 8 | 饮品、冷热饮料 |
| 人物 | 👨 | 16 | 家人、职业称呼 |
| 动作 | 🏃 | 18 | 日常行为动作 |
| 情绪 | 😊 | 14 | 正面、负面情绪表达 |
| 地点 | 📍 | 20 | 公共场所、位置 |
| 日常 | 📅 | 20 | 作息、活动安排 |
| 自然 | 🌳 | 14 | 天气、动植物 |
| 颜色 | 🎨 | 10 | 红、蓝、绿等基本色 |
| 数字 | 🔢 | 12 | 1-10、数量词 |
| 问题 | ❓ | 14 | 疑问词、询问方式 |
| 动物 | 🐾 | 32 | 昆虫、哺乳动物 |
| 身体 | 🧍 | 12 | 身体部位 |
| 天气 | ☀️ | 10 | 天气状况 |
| 交通 | 🚗 | 16 | 陆地、空中、水上交通工具 |

---

## 🚀 快速开始

### 环境要求

- Node.js 18+
- npm 或 yarn
- 现代浏览器（Chrome、Firefox、Safari、Edge，推荐 Chrome）

### 本地开发

```bash
# 克隆项目
git clone https://github.com/YOUR_USERNAME/TC-AAC.git
cd TC-AAC

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问 http://localhost:5173
```

### 构建生产版本

```bash
npm run build
```

构建产物生成在 `dist` 目录，可直接部署到任意静态服务器。

---

## 🌐 部署指南

### 方式一：Vercel（推荐）

1. 访问 [vercel.com](https://vercel.com) 并注册
2. 点击 "Add New Project"
3. 导入 GitHub 仓库
4. 点击 "Deploy" 完成部署

### 方式二：Netlify

1. 访问 [netlify.com](https://netlify.com) 并注册
2. 点击 "Add new site" → "Import an existing project"
3. 连接 GitHub 仓库
4. 构建命令：`npm run build`
5. 发布目录：`dist`

### 方式三：GitHub Pages

1. 仓库 Settings → Pages
2. Source 选择 "GitHub Actions"
3. 部署自动完成

### 方式四：本地静态服务器

```bash
# 安装 serve
npm install -g serve

# 启动服务
serve dist
# 或
npx serve dist

# 访问 http://localhost:3000
```

---

## 📱 使用方法

### 基础操作

1. **选择分类**：点击顶部标签栏切换不同符号类别
2. **添加符号**：点击符号卡片，下方预览区显示当前句子
3. **播放朗读**：点击 🔊 按钮播放当前句子
4. **发送消息**：点击 📤 发送并保存到历史记录
5. **清空重输**：点击 🗑️ 清空当前句子

### 智能预测

系统根据当前输入自动预测下一步可能需要的符号：

- 输入"我要吃" → 推荐食物类别
- 输入"我要喝" → 推荐饮料类别
- 输入"和爸爸" → 推荐动作/地点

### 对话框操作

- **拖动**：拖动对话框顶部灰色区域可自由移动位置
- **调整大小**：拖动边缘或右下角调整尺寸
- **收起/展开**：点击按钮切换显示状态

### 训练模式

1. 进入"训练"页面
2. 选择训练类型
3. 按照提示完成训练
4. 查看成绩并保存记录

---

## 🛠️ 技术栈

| 技术 | 用途 |
|------|------|
| React 18 | UI 框架 |
| TypeScript | 类型安全 |
| Vite 5 | 构建工具 |
| Tailwind CSS | 样式方案 |
| Zustand | 状态管理 |
| localStorage | 数据持久化 |
| Web Speech API | 语音合成 |

---

## 📁 项目结构

```
TC-AAC/
├── src/
│   ├── components/
│   │   ├── training/          # 训练模块
│   │   │   ├── SymbolRecognitionTraining.tsx
│   │   │   ├── SymbolExpressionTraining.tsx
│   │   │   ├── SentencePracticeTraining.tsx
│   │   │   └── CommunicationTurnTraining.tsx
│   │   ├── Header.tsx         # 页头
│   │   ├── CategoryTab.tsx     # 分类标签
│   │   ├── SymbolBoard.tsx     # 符号面板
│   │   ├── MessagePreview.tsx  # 消息预览
│   │   ├── PredictionBar.tsx   # 预测栏
│   │   ├── DraggableDialog.tsx # 可拖动对话框
│   │   └── BottomNav.tsx       # 底部导航
│   ├── pages/
│   │   ├── HomePage.tsx       # 首页
│   │   ├── TrainingPage.tsx    # 训练页
│   │   ├── ProgressPage.tsx    # 成长页
│   │   └── SettingsPage.tsx    # 设置页
│   ├── stores/
│   │   └── useStore.ts        # Zustand 状态
│   ├── data/
│   │   └── symbols.ts         # 符号数据
│   ├── types/
│   │   └── index.ts           # 类型定义
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

---

## 🎨 自定义符号

编辑 `src/data/symbols.ts` 添加自定义符号：

```typescript
{ 
  id: 'custom-1', 
  label: '新符号', 
  category: 'basic', 
  image: '🎯', 
  tags: ['标签1', '标签2'] 
}
```

添加新分类需同时修改：
- `src/data/symbols.ts` 的 `symbols` 数组
- `src/stores/useStore.ts` 的 `categories` 数组

---

## 🔧 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器（热更新）
npm run dev

# 类型检查
npm run typecheck

# 代码格式化
npm run format

# 构建生产版本
npm run build
```

---

## 📝 更新日志

### v2.0.0
- 新增交通工具分类（16个符号）
- 句式训练支持图标+文字显示
- 成长系统记录真实训练数据
- 修复多项已知问题

### v1.0.0
- 初始版本
- 200+ 符号图标
- 4 种训练模式
- 智能预测功能

---

## ⚠️ 注意事项

1. **语音功能**：需要浏览器支持 Web Speech API，推荐使用 Chrome
2. **离线使用**：构建后可完全离线运行，无服务器依赖
3. **数据存储**：所有数据保存在浏览器 localStorage，清理浏览器会清除数据
4. **屏幕适配**：针对平板和手机优化，台式机需放大浏览器窗口

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

## 📧 联系

上海小螺号能力发展中心 (Shanghai Little Conch Ability Development Center)

---

## 📄 License

MIT License - 可自由使用、修改和商用
