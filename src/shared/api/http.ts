import axios from 'axios'

import { env } from '@/shared/config/env'
import { logger } from '@/shared/lib/logger'
import { useAuthStore } from '@/stores/useAuthStore'

/**
 * 全局 Axios 实例：统一 baseURL、超时、鉴权头与基础错误处理。
 * 业务侧请优先通过 TanStack Query 的 queryFn / mutationFn 调用，便于缓存与重试。
 */
export const http = axios.create({
  baseURL: env.VITE_API_BASE_URL || undefined,
  timeout: 30_000,
  headers: {
    'Content-Type': 'application/json',
  },
  validateStatus: (status) => status >= 200 && status < 300,
})

http.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error)) {
      logger.warn('HTTP 请求失败', error.response?.status, error.message)
      if (error.response?.status === 401) {
        useAuthStore.getState().logout()
      }
    }
    return Promise.reject(error)
  },
)
