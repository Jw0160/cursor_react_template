import { z } from 'zod'

/**
 * 运行时环境配置（构建期由 Vite 注入）。
 * 非法配置会在启动时抛出，避免「静默错误」进入生产。
 */
const envSchema = z.object({
  VITE_APP_TITLE: z.string().min(1).default('cursor_react_sbti_v1'),
  VITE_API_BASE_URL: z
    .string()
    .default('')
    .refine(
      (v) => v === '' || /^https?:\/\/.+/.test(v),
      'VITE_API_BASE_URL 须为 http(s) 开头的绝对地址，或留空表示不使用统一 baseURL',
    ),
})

export const env = envSchema.parse({
  VITE_APP_TITLE: import.meta.env.VITE_APP_TITLE,
  VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
})
