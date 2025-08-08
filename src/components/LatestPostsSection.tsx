'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import type { Post } from '@/types/sanity'

interface LatestPostsSectionProps {
  posts: Post[]
}

export function LatestPostsSection({ posts }: LatestPostsSectionProps) {
  
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-4 text-gray-900">
          最新記事
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          最新のテクノロジートピックから日常の発見まで、
          幅広い内容で記事を更新しています。
        </p>

        {posts && posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {posts.map((post) => (
              <Card key={post._id} className="overflow-hidden hover:shadow-lg transition-shadow">
                {/* 記事画像 */}
                <div className="aspect-video relative bg-gray-200 flex items-center justify-center">
                  <div className="text-6xl text-gray-400">📝</div>
                </div>

                <CardHeader>
                  {/* カテゴリー */}
                  {post.categories && post.categories.length > 0 && (
                    <div className="flex gap-1 mb-2">
                      {post.categories.map((category) => (
                        <Badge key={category._id} variant="secondary" className="text-xs">
                          {category.title}
                        </Badge>
                      ))}
                    </div>
                  )}
                  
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
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-600 mb-4">まだ記事がありません。</p>
          </div>
        )}

        {/* すべての記事を見るボタン */}
        <div className="text-center">
          <Button size="lg" asChild>
            <Link href="/blog">
              すべての記事を見る
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}