'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { useState, useMemo, useEffect } from 'react'
import type { Post } from '@/types/sanity'

interface BlogListProps {
  posts: Post[]
}

const POSTS_PER_PAGE = 6

export function BlogList({ posts }: BlogListProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)

  // カテゴリー一覧を取得
  const categories = useMemo(() => {
    const cats = new Set<string>()
    posts.forEach(post => {
      post.categories?.forEach(cat => cats.add(cat.title))
    })
    return Array.from(cats).sort()
  }, [posts])

  // フィルタリングされた記事
  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (post.excerpt || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (post.tags || []).some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      
      const matchesCategory = !selectedCategory || 
                             post.categories?.some(cat => cat.title === selectedCategory)
      
      return matchesSearch && matchesCategory
    })
  }, [posts, searchTerm, selectedCategory])

  // ページネーション
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE)
  const currentPosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  )

  // フィルタリング条件が変わったらページを1に戻す
  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, selectedCategory])

  return (
    <div className="space-y-8">
      {/* 検索・フィルター */}
      <div className="space-y-4">
        {/* 検索バー */}
        <div className="max-w-md mx-auto">
          <Input
            type="text"
            placeholder="記事を検索..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
        </div>

        {/* カテゴリーフィルター */}
        <div className="flex flex-wrap justify-center gap-2">
          <Button
            variant={selectedCategory === null ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(null)}
          >
            すべて
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* 検索結果の表示 */}
      <div className="text-center text-gray-600">
        {filteredPosts.length > 0 ? (
          <p>{filteredPosts.length}件の記事が見つかりました</p>
        ) : (
          <p>条件に一致する記事が見つかりませんでした</p>
        )}
      </div>

      {/* 記事一覧 */}
      {currentPosts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentPosts.map((post) => (
            <Card key={post._id} className="overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
              {/* 記事画像 */}
              <div className="aspect-video relative bg-gray-200 flex items-center justify-center">
                <div className="text-6xl text-gray-400">📝</div>
                {post.featured && (
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-red-500 text-white">注目</Badge>
                  </div>
                )}
              </div>

              <CardHeader className="flex-1">
                {/* カテゴリー */}
                <div className="flex gap-1 mb-2">
                  {post.categories?.map((category) => (
                    <Badge key={category._id} variant="secondary" className="text-xs">
                      {category.title}
                    </Badge>
                  ))}
                </div>
                
                <CardTitle className="text-lg line-clamp-2">
                  <Link 
                    href={`/blog/${post.slug}`}
                    className="hover:text-blue-600 transition-colors"
                  >
                    {post.title}
                  </Link>
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                  {post.excerpt || '記事の抜粋がありません。'}
                </p>

                {/* タグ */}
                {post.tags && post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {post.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                )}

                {/* 作者と日付 */}
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
                      <span className="text-xs">👤</span>
                    </div>
                    <span>{post.author?.name || '作者不明'}</span>
                  </div>
                  <span>{new Date(post.publishedAt).toLocaleDateString('ja-JP')}</span>
                </div>

                {/* 続きを読むリンク */}
                <div className="pt-2">
                  <Link 
                    href={`/blog/${post.slug}`}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
                  >
                    続きを読む →
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* ページネーション */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            前へ
          </Button>
          
          <div className="flex space-x-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </Button>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            次へ
          </Button>
        </div>
      )}
    </div>
  )
}