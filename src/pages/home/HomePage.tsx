import { useQuery } from '@tanstack/react-query'

import { Button } from '@/components/ui/button'
import { queryKeys } from '@/shared/api/query-keys'
import { http } from '@/shared/api/http'
import type { JsonPlaceholderPost } from '@/shared/types/jsonplaceholder'
import { useAuthStore } from '@/stores/useAuthStore'
import { useCounterStore } from '@/stores/useCounterStore'

/** 公开演示接口（与业务 API 分离，便于展示 Axios + Query 全链路） */
const DEMO_POST_URL = 'https://jsonplaceholder.typicode.com/posts/1'

export default function HomePage() {
  const { count, inc, reset } = useCounterStore()
  const token = useAuthStore((s) => s.token)
  const setToken = useAuthStore((s) => s.setToken)

  const postQuery = useQuery({
    queryKey: queryKeys.demo.post(1),
    queryFn: async () => {
      const { data } = await http.get<JsonPlaceholderPost>(DEMO_POST_URL)
      return data
    },
  })

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">企业级起手模板</h1>
        <p className="mt-2 text-muted-foreground">
          已集成：环境变量校验、Axios 实例、Query 键工厂、路由错误边界、懒加载、认证占位、Vitest、CI
          与容器化示例。请按业务域在{' '}
          <code className="rounded bg-muted px-1 text-xs">src/features</code> 下扩展模块。
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-sm font-medium text-foreground">认证占位（localStorage）</h2>
        <p className="text-sm text-muted-foreground">
          当前 Token：{token ? <code className="rounded bg-muted px-1">{token}</code> : '未设置'}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="secondary" onClick={() => setToken('demo-token')}>
            模拟登录
          </Button>
          <Button type="button" variant="outline" onClick={() => setToken(null)}>
            清除 Token
          </Button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-medium text-foreground">Zustand（本地 UI 状态）</h2>
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm text-muted-foreground">计数：{count}</span>
          <Button type="button" onClick={() => inc()}>
            +1
          </Button>
          <Button type="button" variant="outline" onClick={() => reset()}>
            重置
          </Button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-medium text-foreground">TanStack Query + Axios</h2>
        <div className="rounded-lg border border-border bg-card p-4 text-left text-card-foreground shadow-sm">
          {postQuery.isLoading && (
            <p className="text-sm text-muted-foreground">加载文章演示数据…</p>
          )}
          {postQuery.isSuccess && (
            <div className="space-y-2 text-sm">
              <p className="font-medium text-foreground">{postQuery.data.title}</p>
              <p className="text-muted-foreground line-clamp-3">{postQuery.data.body}</p>
            </div>
          )}
          {postQuery.isError && (
            <p className="text-sm text-destructive">请求失败，请检查网络或稍后重试。</p>
          )}
        </div>
      </section>
    </div>
  )
}
