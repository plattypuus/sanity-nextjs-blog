import { BlogPost } from '@/components/BlogPost'
import { notFound } from 'next/navigation'
import { generateBlogPostMetadata } from '@/lib/metadata'
import { getPostBySlug, getAllPostSlugs } from '@/lib/sanity-queries'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs()
  return slugs.map((item) => ({
    slug: item.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  
  if (!post) {
    return {
      title: 'ページが見つかりません',
      description: 'お探しのページは見つかりませんでした。',
    }
  }

  return generateBlogPostMetadata({
    title: post.title,
    description: post.excerpt || post.title,
    slug: post.slug.current,
    publishedAt: post.publishedAt,
    modifiedAt: post.updatedAt || post.publishedAt,
    author: post.author?.name || 'Unknown',
    tags: post.tags || [],
  })
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  
  if (!post) {
    notFound()
  }

  return <BlogPost post={post} />
}