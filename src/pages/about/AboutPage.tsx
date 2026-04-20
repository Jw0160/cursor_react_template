export default function AboutPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">关于</h1>
      <p className="text-muted-foreground">
        本页用于验证路由与布局。建议将业务按「功能域」拆到{' '}
        <code className="rounded bg-muted px-1.5 py-0.5 text-xs">src/features/&lt;domain&gt;</code>
        ，公共能力放在 <code className="rounded bg-muted px-1.5 py-0.5 text-xs">src/shared</code>。
      </p>
    </div>
  )
}
