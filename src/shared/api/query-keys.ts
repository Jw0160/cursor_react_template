/**
 * TanStack Query 键工厂：避免手写散落字符串，便于批量失效与类型推导。
 */
export const queryKeys = {
  root: ['app'] as const,
  demo: {
    /** 示例：第三方演示接口文章 */
    post: (id: number | string) => [...queryKeys.root, 'demo', 'post', id] as const,
  },
} as const
