import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import Link from 'next/link'

export function HeroSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* プロフィール画像 */}
          <div className="flex-shrink-0">
            <Avatar className="w-40 h-40 lg:w-60 lg:h-60">
              <AvatarImage 
                src="/placeholder-avatar.jpg" 
                alt="プロフィール画像" 
              />
              <AvatarFallback className="text-4xl lg:text-6xl">👨‍💻</AvatarFallback>
            </Avatar>
          </div>

          {/* テキストコンテンツ */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              こんにちは！
              <br />
              <span className="text-blue-600">Web開発者</span>です
            </h1>
            
            <p className="text-lg lg:text-xl text-gray-700 mb-8 leading-relaxed">
              テクノロジーへの情熱と日常の発見を綴るブログへようこそ。
              <br />
              プログラミング、Web開発、そして人生について書いています。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" asChild>
                <Link href="/blog">
                  ブログを読む
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/about">
                  プロフィール
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}