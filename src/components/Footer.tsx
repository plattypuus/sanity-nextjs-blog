import Link from 'next/link'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-gray-50/80">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* サイト情報 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">MyBlog</h3>
            <p className="text-sm text-gray-600 mb-4">
              テクノロジーと日常について書く個人ブログです。
            </p>
          </div>

          {/* ナビゲーション */}
          <div>
            <h3 className="text-lg font-semibold mb-4">サイトマップ</h3>
            <nav className="space-y-2">
              <Link 
                href="/" 
                className="block text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                ホーム
              </Link>
              <Link 
                href="/blog" 
                className="block text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                ブログ
              </Link>
              <Link 
                href="/about" 
                className="block text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                プロフィール
              </Link>
              <Link 
                href="/contact" 
                className="block text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                お問い合わせ
              </Link>
            </nav>
          </div>

          {/* SNSリンク */}
          <div>
            <h3 className="text-lg font-semibold mb-4">SNS</h3>
            <div className="flex space-x-4">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-400 transition-colors"
                aria-label="Twitter"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-pink-500 transition-colors"
                aria-label="Instagram"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.987 11.987S24.04 18.607 24.04 11.987C24.041 5.367 18.674.001 12.017.001zM8.449 16.988c-2.426 0-4.396-1.97-4.396-4.396s1.97-4.396 4.396-4.396 4.396 1.97 4.396 4.396-1.969 4.396-4.396 4.396zm7.138 0c-2.426 0-4.396-1.97-4.396-4.396s1.97-4.396 4.396-4.396 4.396 1.97 4.396 4.396-1.969 4.396-4.396 4.396z"/>
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-red-500 transition-colors"
                aria-label="YouTube"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* コピーライト */}
        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-sm text-gray-600">
            © {currentYear} MyBlog. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}