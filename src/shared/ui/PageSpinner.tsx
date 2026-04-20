/**
 * 路由懒加载时的占位：可按设计系统替换为骨架屏或品牌动画。
 */
export function PageSpinner() {
  return (
    <div
      className="flex min-h-[40vh] items-center justify-center"
      role="status"
      aria-live="polite"
      aria-label="加载中"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-muted-foreground border-t-primary" />
    </div>
  )
}
