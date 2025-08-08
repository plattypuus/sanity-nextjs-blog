import type { Metadata } from 'next'

// デフォルトメタデータ
export const defaultMetadata: Metadata = {
  title: {
    default: 'MyBlog - テクノロジーと日常を綴る個人ブログ',
    template: '%s | MyBlog',
  },
  description: 'Web開発者の日常とテクノロジーについて書く個人ブログです。Next.js、React、TypeScriptなどのモダンな技術について発信しています。',
  keywords: [
    'ブログ',
    'Web開発',
    'フロントエンド',
    'Next.js',
    'React',
    'TypeScript',
    'プログラミング',
    'テクノロジー',
    '個人ブログ',
    '技術ブログ'
  ],
  authors: [{ name: '山田太郎' }],
  creator: '山田太郎',
  publisher: 'MyBlog',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    url: 'https://my-blog-liart-ten.vercel.app',
    siteName: 'MyBlog',
    title: 'MyBlog - テクノロジーと日常を綴る個人ブログ',
    description: 'Web開発者の日常とテクノロジーについて書く個人ブログです。Next.js、React、TypeScriptなどのモダンな技術について発信しています。',
    images: [
      {
        url: 'https://my-blog-liart-ten.vercel.app/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'MyBlog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MyBlog - テクノロジーと日常を綴る個人ブログ',
    description: 'Web開発者の日常とテクノロジーについて書く個人ブログです。',
    creator: '@your_twitter_handle',
    images: ['https://my-blog-liart-ten.vercel.app/og-image.jpg'],
  },
  verification: {
    google: 'your-google-site-verification',
    yandex: 'your-yandex-verification',
  },
  alternates: {
    canonical: 'https://my-blog-liart-ten.vercel.app',
  },
}

// ページ別メタデータ生成関数
export function generatePageMetadata({
  title,
  description,
  path = '',
  image,
  publishedAt,
  modifiedAt,
  type = 'website',
}: {
  title: string
  description: string
  path?: string
  image?: string
  publishedAt?: string
  modifiedAt?: string
  type?: 'website' | 'article'
}): Metadata {
  const url = `https://my-blog-liart-ten.vercel.app${path}`
  const ogImage = image || 'https://my-blog-liart-ten.vercel.app/og-image.jpg'

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      ...defaultMetadata.openGraph,
      type,
      title,
      description,
      url,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      publishedTime: publishedAt,
      modifiedTime: modifiedAt,
    },
    twitter: {
      ...defaultMetadata.twitter,
      title,
      description,
      images: [ogImage],
    },
  }
}

// ブログ記事用メタデータ生成
export function generateBlogPostMetadata({
  title,
  description,
  slug,
  publishedAt,
  modifiedAt,
  image,
  author,
  tags,
}: {
  title: string
  description: string
  slug: string
  publishedAt: string
  modifiedAt?: string
  image?: string
  author: string
  tags?: string[]
}): Metadata {
  return {
    ...generatePageMetadata({
      title,
      description,
      path: `/blog/${slug}`,
      image,
      publishedAt,
      modifiedAt,
      type: 'article',
    }),
    authors: [{ name: author }],
    keywords: tags,
    openGraph: {
      ...generatePageMetadata({
        title,
        description,
        path: `/blog/${slug}`,
        image,
        publishedAt,
        modifiedAt,
        type: 'article',
      }).openGraph,
      type: 'article',
      authors: [author],
      tags,
    },
  }
}

// 構造化データ生成
export function generateJsonLd({
  type,
  title,
  description,
  url,
  image,
  publishedAt,
  modifiedAt,
  author,
}: {
  type: 'WebSite' | 'BlogPosting' | 'Person'
  title: string
  description: string
  url: string
  image?: string
  publishedAt?: string
  modifiedAt?: string
  author?: string
}) {
  const baseSchema = {
    '@context': 'https://schema.org',
    '@type': type,
    name: title,
    description,
    url,
  }

  if (type === 'WebSite') {
    return {
      ...baseSchema,
      publisher: {
        '@type': 'Person',
        name: 'MyBlog',
      },
    }
  }

  if (type === 'BlogPosting') {
    return {
      ...baseSchema,
      headline: title,
      image: image ? [image] : undefined,
      datePublished: publishedAt,
      dateModified: modifiedAt || publishedAt,
      author: {
        '@type': 'Person',
        name: author,
      },
      publisher: {
        '@type': 'Person',
        name: 'MyBlog',
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': url,
      },
    }
  }

  return baseSchema
}