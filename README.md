# cursor_react_sbti_v1

企业级前端 **SPA 起手模板**：React 19、Vite、TypeScript、React Router v6（`createBrowserRouter`）、Zustand、TanStack Query、Axios、Zod、shadcn/ui 风格组件与 Tailwind CSS v4。

## 目录结构（约定）

| 路径                 | 说明                                                         |
| -------------------- | ------------------------------------------------------------ |
| `src/app/`           | 应用壳：`App`、`AppProviders`、路由与路径常量                |
| `src/layouts/`       | 布局组件                                                     |
| `src/pages/`         | 页面（按路由拆分；懒加载入口在 `app/router/lazy-pages.tsx`） |
| `src/features/`      | 按业务域拆分的功能模块（占位）                               |
| `src/shared/`        | 跨域复用：`api`、`config`、`lib`、`ui`、`types`              |
| `src/components/ui/` | shadcn 风格基础组件                                          |
| `src/stores/`        | Zustand 状态（示例：计数器、认证占位）                       |

## 环境变量

复制 `.env.example` 为 `.env` / `.env.local`（勿提交密钥），变量须以 `VITE`\_ 前缀暴露给前端。校验逻辑见 `src/shared/config/env.ts`。

## 脚本

```bash
npm run dev           # 开发
npm run build         # 生产构建
npm run preview       # 预览构建结果
npm run lint          # ESLint
npm run format        # Prettier 写入
npm run format:check  # Prettier 检查
npm run test          # Vitest 监视模式
npm run test:run      # Vitest 单次（CI）
npm run test:coverage # 覆盖率
```

## Git 规范

- **Husky**：`pre-commit` 执行 `lint-staged`；`commit-msg` 走 Commitlint。
- **提交信息**：遵循 Conventional Commits，例如：`feat: 添加登录页`、`fix: 修复请求重试`。

## 容器部署

```bash
docker build -t cursor-react-sbti .
docker run -p 8080:80 cursor-react-sbti
```

镜像内使用 Nginx 托管 `dist`，并配置 SPA `try_files` 回退到 `index.html`（见 `deploy/nginx/default.conf`）。

## 可观测与后续扩展

- 将 `src/shared/lib/logger.ts` 替换为 Sentry / OpenTelemetry SDK。
- 在 Axios 响应拦截器或 Query 的 `meta` 中统一弹出 Toast（如 sonner）。
- 需要 **Ant Design** 时可 `npm install antd` 并单独建一层 `src/shared/ui/antd`，避免与 Tailwind 全局样式冲突。

## shadcn CLI

网络可用时可在项目根目录执行：

```bash
npx shadcn@latest add card
```

已配置 `components.json` 与 `@/` 别名。
