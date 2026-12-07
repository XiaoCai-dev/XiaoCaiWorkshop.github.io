# 使用教程

从「新建一篇内容」到「上线」到「删除」的完整流程。所有内容都是 Markdown，放在仓库的 `content/` 文件夹里。

---

## 0. 核心概念

- **内容目录**：仓库里的 `content/`。用 Obsidian 打开这个文件夹来编辑（不是项目根目录）。
- **一个顶层文件夹 = 一个项目**：`content/xianyu_rag_agent/`。
- **项目里的 `README.md` = 项目首页**：`content/xianyu_rag_agent/README.md` → 网址 `/projects/xianyu_rag_agent/`。
- **每个 `.md` = 一个页面**：`content/xianyu_rag_agent/docs/setup.md` → `/projects/xianyu_rag_agent/docs/setup`。
- **根 `README.md` = 首页文案**：`content/README.md` 的 frontmatter 决定首页 hero。
- 改完保存，dev server 自动刷新，无需重启。

---

## 1. 本地预览

```sh
npm install        # 第一次或拉取更新后
npm run dev        # http://localhost:3000
```

浏览器打开 http://localhost:3000 。Obsidian 里保存后，页面自动热更新。

---

## 2. 新建文件

### 方式 A：Obsidian 直接建（最快）

1. 在 Obsidian（打开的是 `content/` 文件夹）里，进到某个项目目录，比如 `content/xianyu_rag_agent/docs/`。
2. 新建一个 `.md` 文件，比如 `setup.md`，写内容。
3. 保存。左侧文件树立刻多出这一项，访问 `/projects/xianyu_rag_agent/docs/setup` 即可。

子目录会自动反映成路由和文件树层级，不用任何额外配置。

### 方式 B：脚手架命令（带模板）

```sh
npm run new                              # 交互式：选「项目」或「文档」
npm run new -- doc xianyu_rag_agent docs/setup   # 直接建一篇文档
npm run new -- project aura                      # 直接建一个新项目（用默认值，事后改）
```

脚手架会自动建好文件、写入模板；建项目时还会往 `src/data/projects.json` 加好条目。

### 新建一个完整项目（手动三步）

1. 在 `content/` 下建文件夹：`content/aura/`，放一个 `README.md`（它就是项目首页 `/projects/aura/`）。
2. 在 `src/data/projects.json` 加一条（`slug` 必须等于文件夹名）：
   ```json
   { "slug": "aura", "name": "AURA", "tagline": "...", "description": "...",
     "year": "2026", "tags": ["AI"], "github": "https://github.com/XiaoCai-dev",
     "accent": "#22c55e" }
   ```
3. 保存。项目列表页和 `/projects/aura/` 立即可用。

> `projects.json` 里没有条目的文件夹不会生成站点（配置按这个文件注册 docs 实例）。

---

## 3. 上传 / 更新到线上（git 部署）

内容在 `content/` 里，是 git 跟踪的，所以「上传」= `git push`，GitHub Actions 会自动构建并发布到 GitHub Pages。

### 首次设置（只做一次）

1. 仓库 **Settings → Pages → Build and deployment → Source：GitHub Actions**。
2. 本地连远程并首次推送：
   ```sh
   git remote add origin https://github.com/XiaoCai-dev/XiaoCaiWorkshop.github.io.git
   git add .
   git commit -m "init site"
   git push -u origin main
   ```
   推送后 `.github/workflows/deploy.yml` 会自动跑构建并发布。等 1~2 分钟，打开
   `https://xiaocai-dev.github.io/XiaoCaiWorkshop.github.io/`。

> 站点路径由 `docusaurus.config.ts` 顶部的 `SITE_URL` / `BASE_URL` 决定。
> 当前仓库名是 `XiaoCaiWorkshop.github.io`，不等于用户名 `xiaocai-dev`，所以属于**项目主页**，
> 网址带 `/XiaoCaiWorkshop.github.io/` 前缀。改仓库名时两个常量要一起改。

### 日常更新（每次改完）

```sh
git add .
git commit -m "更新闲鱼客服架构文档"
git push
```

推完即触发部署，几分钟后线上更新。本地 `npm run dev` 看的是即时效果，线上略晚于本地。

---

## 4. 删除

### 删除一篇文档

直接在 Obsidian 里删掉那个 `.md` 文件（或 `rm content/xianyu_rag_agent/docs/setup.md`）。保存后文件树和路由同步消失。

### 删除整个项目

1. 删掉 `content/<项目>/` 整个文件夹。
2. 从 `src/data/projects.json` 里删掉对应那条（`slug` 匹配的那个对象）。

### 让删除同步到线上

```sh
git add .
git commit -m "移除旧项目 xxx"
git push
```

用 `git rm <文件>` 也行，效果一样。

---

## 5. 小技巧

- **站内链接**：同项目内用 `[[architecture]]` 会自动指到 `/projects/<当前项目>/architecture`（按文件名，限同项目）。跨项目或跨子目录的链接，用普通 Markdown 链接更稳：`[架构](/projects/kino/architecture)`。
- **首页文字**：改 `content/README.md` 的 frontmatter（`name` / `role_zh` / `role_en` / `tagline_zh` / `tagline_en` / `focus` / `welcome_zh` / `welcome_en`）。`_en` 字段留空时英文回退到中文。
- **侧栏名字太长**：在 md 的 frontmatter 加 `sidebar_label: 概览`，文件树里就显示短名字。
- **深色模式**：默认跟随系统，右上角也有切换按钮。
- **中英切换**：页面右上角「中 / EN」按钮，记忆你的选择（localStorage）。只切换界面文字，正文按你写的语言显示。
- **项目配色**：`projects.json` 里每个项目的 `accent` 字段控制该项目标题和卡片主题色。
- **本地构建检查**：`npm run build` 会构建到 `build/`，`npm run serve` 可预览，用来确认改完能正常构建再推送。

---

## 命令速查

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 本地预览 `localhost:3000` |
| `npm run build` | 构建到 `build/`（推送前自检） |
| `npm run serve` | 预览生产构建 |
| `npm run new` | 交互式新建项目/文档 |
| `npm run new -- doc xianyu_rag_agent docs/setup` | 直接建文档 |
| `npm run new -- project aura` | 直接建项目 |
| `git add . && git commit -m "..." && git push` | 上传更新到线上 |
