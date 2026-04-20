import { Suspense } from 'react'
import { Link, Outlet } from 'react-router-dom'

import { paths } from '@/app/router/paths'
import { PageSpinner } from '@/shared/ui/PageSpinner'

/**
 * 主布局：顶栏导航 + Outlet；懒加载页面统一包在 Suspense 内。
 */
export function MainLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="border-b border-border bg-background/80 backdrop-blur">
        <nav className="mx-auto flex max-w-3xl items-center gap-6 px-6 py-4 text-sm">
          <Link to={paths.home} className="font-medium text-foreground hover:underline">
            首页
          </Link>
          <Link
            to={paths.about}
            className="text-muted-foreground hover:text-foreground hover:underline"
          >
            关于
          </Link>
        </nav>
      </header>
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 py-10">
        <Suspense fallback={<PageSpinner />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}
