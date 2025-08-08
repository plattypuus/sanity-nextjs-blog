'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'
import { useState } from 'react'
import type { Post } from '@/types/sanity'

interface Props {
  post: Post
}

export function BlogPost({ post }: Props) {
  const [copiedUrl, setCopiedUrl] = useState(false)

  const handleShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopiedUrl(true)
      setTimeout(() => setCopiedUrl(false), 2000)
    } catch (err) {
      console.error('Failed to copy URL:', err)
    }
  }

  const handleShareTwitter = () => {
    const url = window.location.href
    const text = `${post.title} | MyBlog`
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      '_blank'
    )
  }

  const handleShareLine = () => {
    const url = window.location.href
    const text = post.title
    window.open(
      `https://line.me/R/msg/text/?${encodeURIComponent(text)}%0D%0A${encodeURIComponent(url)}`,
      '_blank'
    )
  }

  const handleShareFacebook = () => {
    const url = window.location.href
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      '_blank'
    )
  }

  // コンテンツをレンダリング（SanityのPortableTextまたはMarkdownに対応）
  const renderContent = (content: unknown) => {
    // contentがnullまたはundefinedの場合
    if (!content) {
      return <p className="text-gray-600">コンテンツが利用できません。</p>
    }
    
    // Sanityのbodyがstring型の場合（下位互換性のため）
    if (typeof content === 'string') {
      return content
        .split('\n')
        .map((line, index) => {
          // ヘッダー
          if (line.startsWith('# ')) {
            return <h1 key={index} className="text-3xl font-bold mt-8 mb-4">{line.replace('# ', '')}</h1>
          }
          if (line.startsWith('## ')) {
            return <h2 key={index} className="text-2xl font-semibold mt-6 mb-3">{line.replace('## ', '')}</h2>
          }
          if (line.startsWith('### ')) {
            return <h3 key={index} className="text-xl font-medium mt-4 mb-2">{line.replace('### ', '')}</h3>
          }
          
          // コードブロック（簡易実装）
          if (line.startsWith('```')) {
            return <div key={index} className="bg-gray-100 p-4 rounded-lg font-mono text-sm my-4">
              コードブロック（実装中）
            </div>
          }
          
          // リスト
          if (line.startsWith('- ')) {
            return <li key={index} className="ml-4 mb-1">{line.replace('- ', '')}</li>
          }
          
          // 段落
          if (line.trim() === '') {
            return <br key={index} />
          }
          
          return <p key={index} className="mb-4 leading-relaxed">{line}</p>
        })
    }
    
    // SanityのPortableText形式の場合
    if (Array.isArray(content)) {
      return content.map((block, index) => {
        if (block._type === 'block') {
          return (
            <div key={index} className="mb-4 leading-relaxed">
              {block.children?.map((child: {text: string}, childIndex: number) => (
                <span key={childIndex}>{child.text}</span>
              ))}
            </div>
          )
        }
        return null
      })
    }
    
    // フォールバック
    return <p className="text-gray-600">コンテンツが利用できません。</p>
  }

  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      {/* パンくずナビ */}
      <nav className="mb-8 text-sm">
        <Link href="/" className="text-blue-600 hover:underline">ホーム</Link>
        {' > '}
        <Link href="/blog" className="text-blue-600 hover:underline">ブログ</Link>
        {' > '}
        <span className="text-gray-600">{post.title}</span>
      </nav>

      {/* 記事ヘッダー */}
      <header className="mb-8">
        {/* カテゴリー */}
        <div className="flex gap-2 mb-4">
          {post.categories?.map((category) => (
            <Badge key={category._id} variant="secondary">
              {category.title}
            </Badge>
          ))}
          {post.featured && (
            <Badge className="bg-red-500 text-white">注目記事</Badge>
          )}
        </div>

        {/* タイトル */}
        <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-6 leading-tight">
          {post.title}
        </h1>

        {/* メタ情報 */}
        <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
              <span className="text-sm">👤</span>
            </div>
            <span>{post.author?.name || '作者不明'}</span>
          </div>
          <div>
            公開日：{new Date(post.publishedAt).toLocaleDateString('ja-JP')}
          </div>
          {post.updatedAt && (
            <div>
              更新日：{new Date(post.updatedAt).toLocaleDateString('ja-JP')}
            </div>
          )}
        </div>

        {/* シェアボタン */}
        <div className="mb-8">
          <h3 className="text-sm font-medium text-gray-700 mb-3">この記事をシェア</h3>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2">
            <Button onClick={handleShareLink} variant="outline" size="sm" className="justify-start">
              {copiedUrl ? '✓ コピー済み' : '🔗 URLをコピー'}
            </Button>
            <Button onClick={handleShareTwitter} variant="outline" size="sm" className="justify-start">
              🐦 Twitter
            </Button>
            <Button onClick={handleShareLine} variant="outline" size="sm" className="justify-start">
              💬 LINE
            </Button>
            <Button onClick={handleShareFacebook} variant="outline" size="sm" className="justify-start">
              📘 Facebook
            </Button>
          </div>
        </div>
      </header>

      {/* 記事本文 */}
      <div className="prose prose-lg max-w-none mb-12">
        <div className="bg-gray-200 aspect-video flex items-center justify-center rounded-lg mb-8">
          <span className="text-6xl text-gray-400">📝</span>
        </div>
        
        <div className="text-gray-800 leading-relaxed">
          {renderContent(post.body)}
        </div>
      </div>

      {/* タグ */}
      {post.tags && post.tags.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-3">タグ</h3>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                #{tag}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* 著者情報 */}
      <Card className="mb-12">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-4">著者について</h3>
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">👤</span>
            </div>
            <div>
              <h4 className="font-medium text-lg mb-2">{post.author?.name || '作者不明'}</h4>
              <p className="text-gray-600 leading-relaxed">{post.author?.bio || '作者の情報がありません。'}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ナビゲーション */}
      <div className="flex justify-between items-center pt-8 border-t">
        <Link href="/blog">
          <Button variant="outline">
            ← ブログ一覧に戻る
          </Button>
        </Link>
        <Link href="/">
          <Button variant="outline">
            ホームページへ
          </Button>
        </Link>
      </div>
    </article>
  )
}