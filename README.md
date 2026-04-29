# blog-web

基于 **Vue 3 + TypeScript + Vite** 的博客前端，包含首页滚动动效、**Matter.js** 物理粒子层与文章列表等模块，通过 **Axios** 对接后端 API（默认指向本地 Nest 服务）。

## 技术栈

| 类别 | 说明 |
|------|------|
| 框架 | Vue 3（`<script setup>`）、Vue Router 4（History 模式） |
| 构建 | Vite 8、TypeScript 6 |
| UI | Element Plus（`unplugin-vue-components` + `ElementPlusResolver` 按需解析） |
| 样式 | Less、全局变量见 `src/styles/main.less` |
| 动效 | GSAP 3 + ScrollTrigger（`useHomeAnimation` 集中管理） |
| 物理 | Matter.js + Canvas（首页粒子，见 `src/features/home/effects/`） |
| 请求 | Axios 实例 `src/api/request.api.ts` |

## 目录结构（节选）

```text
src/
├── api/                    # HTTP 封装与接口模块
├── features/
│   ├── home/               # 首页
│   │   ├── animations/     # GSAP ScrollTrigger（useHomeAnimation）
│   │   ├── effects/        # Matter 粒子画布（HomeMatterParticles + composable）
│   │   ├── sections/       # Hero / Intro / Articles / Footer 区块
│   │   └── views/          # HomePage
│   └── article/            # 文章列表等
├── router/
├── styles/
├── App.vue
└── main.ts
```

## 环境要求

- **Node.js**：建议 LTS（如 20+）
- **包管理**：npm（仓库含 `package-lock.json`）

## Matter.js 官方 Ball Pool 静态示例

仓库内 **`public/matter-demo/`** 为 Matter 官方 demo 结构（`Render` + `Runner` + 鼠标约束），不经过 Vue 打包。

1. 执行 `npm run dev`
2. 浏览器打开：**http://localhost:5173/matter-demo/index.html**

页面通过 CDN 加载 `matter-js@0.20.0`，再加载同目录下的 `ballPool.js`。`matter-wrap` 在未打包环境下不可用，try/catch 会静默跳过（环绕效果可能缺失，不影响主交互）。

生产构建后同样可通过 **`/matter-demo/index.html`** 访问（`public` 会复制到 `dist` 根目录）。

## 快速开始

```bash
# 安装依赖
npm install

# 本地开发（默认 http://localhost:5173）
npm run dev

# 类型检查 + 生产构建
npm run build

# 预览构建产物
npm run preview
```

## 路由

| 路径 | 说明 |
|------|------|
| `/` | 重定向至 `/home` |
| `/home` | 首页（区块动效 + 可选物理粒子层） |
| `/article` | 文章列表 |

## 后端与接口

- Axios `baseURL` 默认为 **`http://localhost:3001/api`**，与 Nest 全局前缀 `api` 对齐。
- 修改环境时，请编辑 `src/api/request.api.ts`（或后续可改为读取 `import.meta.env` 与 `.env` 文件）。

## 首页动效说明

- **GSAP**：逻辑集中在 `src/features/home/animations/useHomeAnimation.ts`，在 `HomePage` 挂载后通过 `gsap.context` 绑定首页根节点，卸载时 `revert()` 回收 ScrollTrigger。
- **Matter 粒子**：`[data-matter-hitbox]` 标记的 DOM 会同步为静态碰撞体；向下快速滚动时从视口底部生成小方块，场上粒子数量上限为 **50**（超出时按创建顺序移除最早粒子）。系统开启「减少动态效果」时不启用该层。
- 为文案添加碰撞区域：在元素上增加 **`data-matter-hitbox`**（参见各 `sections` 内写法）。

## Cursor Agent Skills（可选）

仓库内可包含 `.cursor/skills/`（例如 GSAP 官方技能包），供 Cursor Agent 按任务自动参考。安装或更新技能可使用社区 CLI（需网络可达 GitHub）：

```bash
npx skills add https://github.com/greensock/gsap-skills -a cursor -y
```

## 许可证

私有项目；第三方库以各自许可证为准（Vue、Vite、GSAP、Matter.js、Element Plus 等）。
