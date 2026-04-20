import { lazy } from 'react'

/**
 * 路由级懒加载：与 createBrowserRouter 解耦，避免 router 文件触发 react-refresh 规则误报。
 */
export const HomePage = lazy(() => import('@/pages/home/HomePage'))
export const AboutPage = lazy(() => import('@/pages/about/AboutPage'))
export const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))
