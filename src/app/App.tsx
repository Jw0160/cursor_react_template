import { RouterProvider } from 'react-router-dom'

import { router } from '@/app/router/router'

/**
 * 根组件：仅挂载路由器，其它能力由 AppProviders 注入。
 */
export function App() {
  return <RouterProvider router={router} />
}
