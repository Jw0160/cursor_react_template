import { createBrowserRouter } from 'react-router-dom'

import { MainLayout } from '@/layouts/MainLayout'
import RouteErrorPage from '@/pages/RouteErrorPage'

import { AboutPage, HomePage, NotFoundPage } from './lazy-pages'

/**
 * 数据路由：errorElement 捕获子路由错误；页面懒加载以优化首包。
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
