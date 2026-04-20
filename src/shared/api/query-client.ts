import { QueryClient } from '@tanstack/react-query'

/**
 * 全局 QueryClient：集中默认重试与缓存策略。
 * 全局错误提示建议在具体 query/mutation 或 UI 层统一处理（如 toast）。
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: import.meta.env.PROD,
    },
    mutations: {
      retry: 0,
    },
  },
})
