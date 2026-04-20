import { Component, type ErrorInfo, type ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import { logger } from '@/shared/lib/logger'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
}

/**
 * 类组件错误边界：捕获子树渲染期异常，避免整页白屏。
 * 路由级错误请使用 React Router 的 errorElement。
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    logger.error('ErrorBoundary', error, errorInfo.componentStack)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-8 text-center">
          <h1 className="text-lg font-semibold text-destructive">应用渲染异常</h1>
          <p className="max-w-md text-sm text-muted-foreground">
            {this.state.error?.message ?? '请刷新页面或联系管理员。'}
          </p>
          <Button
            type="button"
            onClick={() => this.setState({ hasError: false, error: undefined })}
          >
            重试
          </Button>
        </div>
      )
    }

    return this.props.children
  }
}
