/**
 * 轻量日志封装：开发环境输出调试信息，错误始终上报到 console。
 * 后续可替换为 Sentry / OpenTelemetry 等可观测方案。
 */
const isDev = import.meta.env.DEV

export const logger = {
  debug: (...args: unknown[]) => {
    if (isDev) console.debug('[app]', ...args)
  },
  info: (...args: unknown[]) => {
    if (isDev) console.info('[app]', ...args)
  },
  warn: (...args: unknown[]) => {
    if (isDev) console.warn('[app]', ...args)
  },
  error: (...args: unknown[]) => {
    console.error('[app]', ...args)
  },
}
