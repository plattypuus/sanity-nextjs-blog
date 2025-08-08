import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center space-y-8 max-w-md mx-auto">
        <div className="space-y-4">
          <h1 className="text-6xl font-bold text-gray-900">404</h1>
          <h2 className="text-2xl font-semibold text-gray-700">
            ページが見つかりません
          </h2>
          <p className="text-gray-600 leading-relaxed">
            お探しのページは存在しないか、移動した可能性があります。
            URLをご確認いただくか、ホームページから目的のページをお探しください。
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild>
            <Link href="/">
              ホームページに戻る
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/blog">
              ブログ記事を見る
            </Link>
          </Button>
        </div>

        {/* 関連リンク */}
        <div className="pt-8 border-t">
          <h3 className="text-lg font-medium mb-4 text-gray-900">
            よく見られているページ
          </h3>
          <div className="space-y-2">
            <Link 
              href="/blog/nextjs-15-new-features" 
              className="block text-blue-600 hover:text-blue-800 hover:underline"
            >
              Next.js 15の新機能を徹底解説
            </Link>
            <Link 
              href="/blog/typescript-api-design" 
              className="block text-blue-600 hover:text-blue-800 hover:underline"
            >
              TypeScriptの型安全性を活用したAPI設計
            </Link>
            <Link 
              href="/about" 
              className="block text-blue-600 hover:text-blue-800 hover:underline"
            >
              プロフィール
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}