import { isRouteErrorResponse, Link, useRouteError } from 'react-router-dom'

import { paths } from '@/app/router/paths'
import { Button } from '@/components/ui/button'

/**
 * React Router errorElement：展示 loader/action 或渲染期抛出的路由错误。
 */
export default function RouteErrorPage() {
  const error = useRouteError()
  let message = '未知错误'

  if (isRouteErrorResponse(error)) {
    message = `${error.status} ${error.statusText}`
  } else if (error instanceof Error) {
    message = error.message
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-lg font-semibold">路由异常</h1>
      <p className="max-w-md text-sm text-muted-foreground">{message}</p>
      <Button asChild>
        <Link to={paths.home}>返回首页</Link>
      </Button>
    </div>
  )
}
