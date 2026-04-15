# My Todo

一个响应式待办事项应用，支持暗黑/亮色主题、中英文切换、优先级管理和数据看板。

**在线预览**：[https://leirong.github.io/my-todo/](https://leirong.github.io/my-todo/)

## 预览

| PC 端 | 移动端 |
|:---:|:---:|
| ![PC 端预览](./public/pc.png) | ![移动端预览](./public/mobile.png) |

## 功能

- **CRUD** — 新增、编辑、删除、完成/取消完成待办
- **优先级** — 高 / 中 / 低三级，高优先级置顶排序
- **搜索** — 实时关键词过滤，300ms 防抖
- **数据看板** — 总数/已完成/待完成指标卡、完成率圆环、优先级分布条
- **主题切换** — 亮色 / 暗黑模式，跟随系统偏好
- **国际化** — 中 / 英文切换，自动检测浏览器语言
- **响应式** — 移动端、平板、桌面端自适应布局
- **数据持久化** — LocalStorage 存储，刷新不丢失
- **微交互动画** — 纯 CSS 实现进入、删除滑出、勾选等动画

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 19 |
| 语言 | TypeScript 6 |
| 构建 | Vite 8 |
| 样式 | SASS + CSS Modules |
| 状态管理 | React Context + useReducer |
| 主题 | CSS 自定义属性 + `data-theme` |
| 国际化 | 自定义轻量 i18n hook |
| 部署 | GitHub Pages + GitHub Actions |

零 UI 组件库依赖，所有组件手写实现。

## 项目结构

```
src/
├── types/           # 数据模型与类型定义
├── services/        # LocalStorage 封装
├── i18n/            # 国际化翻译文件与工具
├── context/         # TodoContext / ThemeContext / I18nContext
├── hooks/           # useTodos / useTheme / useI18n / useDebounce
├── utils/           # className 拼接、ID 生成、排序、统计
├── styles/          # 全局 SASS 变量、主题、mixin、reset、动画
└── components/
    ├── Header/      # 顶栏（Logo + 搜索 + 主题/语言切换）
    ├── SearchBar/   # 搜索框（移动端折叠展开）
    ├── TodoInput/   # 新增待办表单
    ├── TodoList/    # 待办列表
    ├── TodoItem/    # 单条待办（勾选、编辑、删除）
    ├── TodoEdit/    # 行内编辑表单
    ├── Dashboard/   # 数据看板（指标卡 + 圆环 + 分布条）
    ├── EmptyState/  # 空状态插画
    ├── ThemeToggle/ # 主题切换按钮
    ├── LangToggle/  # 语言切换按钮
    ├── Layout/      # 页面壳
    └── common/      # Button / IconButton / Badge / ConfirmDialog
```

## 快速开始

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 预览生产构建
pnpm preview
```

## 部署

### 手动部署

```bash
pnpm deploy
```

构建项目并推送 `dist` 目录到 `gh-pages` 分支。

### 自动部署

代码推送到 `main` 分支后，GitHub Actions 自动构建并部署到 GitHub Pages。

工作流配置：`.github/workflows/deploy.yml`

## License

MIT
