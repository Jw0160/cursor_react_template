import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

/**
 * 认证状态（占位）：演示 Bearer Token 注入 HTTP 头。
 * 生产环境请结合 HttpOnly Cookie / BFF / 刷新令牌策略评估 XSS 风险。
 */
interface AuthState {
  token: string | null
  setToken: (token: string | null) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      setToken: (token) => set({ token }),
      logout: () => set({ token: null }),
    }),
    {
      name: 'app-auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ token: state.token }),
    },
  ),
)
