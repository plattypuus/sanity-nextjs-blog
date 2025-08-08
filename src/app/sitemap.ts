import { MetadataRoute } from 'next'

// サンプルデータ（後でSanityから取得）
const posts = [
  {
    slug: 'nextjs-15-new-features',
    publishedAt: '2024-01-15',
    updatedAt: '2024-01-16',
  },
  {
    slug: 'typescript-api-design',
    publishedAt: '2024-01-10',
    updatedAt: '2024-01-11',
  },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://my-blog-liart-ten.vercel.app'
  
  // 静的ページ
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
  ]

  // ブログ記事ページ
  const blogPages = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.publishedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  return [...staticPages, ...blogPages]
}