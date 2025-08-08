import { BlogList } from '@/components/BlogList'
import { getAllPosts } from '@/lib/sanity-queries'
import { generatePageMetadata } from '@/lib/metadata'
import type { Metadata } from 'next'

export const metadata: Metadata = generatePageMetadata({
  title: 'ブログ',
  description: 'テクノロジーの最新トピックから日常の発見まで、さまざまなテーマについて書いています。',
  path: '/blog'
})

export default async function BlogPage() {
  const posts = await getAllPosts()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
          ブログ
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          テクノロジーの最新トピックから日常の発見まで、
          さまざまなテーマについて書いています。
        </p>
      </div>
      
      <BlogList posts={posts} />
    </div>
  )
}