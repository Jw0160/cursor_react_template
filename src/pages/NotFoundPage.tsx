import { paths } from '@/app/router/paths'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'

/** 404：匹配子路由 path: '*' */
export default function NotFoundPage() {
  return (
    <div className="space-y-4 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">页面不存在</h1>
      <p className="text-muted-foreground">请检查链接是否正确，或返回首页继续浏览。</p>
      <Button asChild>
        <Link to={paths.home}>回首页</Link>
      </Button>
    </div>
  )
}
