import { groq } from 'next-sanity'
import { client } from './sanity'
import type { Post, Category, Project, SiteSettings } from '@/types/sanity'

// 記事一覧取得
export async function getAllPosts(): Promise<Post[]> {
  return client.fetch(
    groq`*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
      _id,
      title,
      "slug": slug.current,
      excerpt,
      mainImage {
        asset -> {
          _id,
          url
        },
        alt
      },
      author -> {
        _id,
        name,
        "slug": slug.current,
        image {
          asset -> {
            _id,
            url
          }
        },
        bio,
        jobTitle,
        company,
        skills,
        socialLinks
      },
      categories[] -> {
        _id,
        title,
        "slug": slug.current,
        description
      },
      tags,
      publishedAt,
      updatedAt,
      featured,
      body
    }`
  )
}

// 個別記事取得
export async function getPostBySlug(slug: string): Promise<Post | null> {
  return client.fetch(
    groq`*[_type == "post" && slug.current == $slug][0] {
      _id,
      title,
      "slug": slug.current,
      excerpt,
      mainImage {
        asset -> {
          _id,
          url
        },
        alt
      },
      author -> {
        _id,
        name,
        "slug": slug.current,
        image {
          asset -> {
            _id,
            url
          }
        },
        bio,
        jobTitle,
        company,
        skills,
        socialLinks
      },
      categories[] -> {
        _id,
        title,
        "slug": slug.current,
        description
      },
      tags,
      publishedAt,
      updatedAt,
      featured,
      body
    }`,
    { slug }
  )
}

// 注目記事取得
export async function getFeaturedPosts(limit: number = 3): Promise<Post[]> {
  return client.fetch(
    groq`*[_type == "post" && featured == true && defined(slug.current)] | order(publishedAt desc)[0...$limit] {
      _id,
      title,
      "slug": slug.current,
      excerpt,
      mainImage {
        asset -> {
          _id,
          url
        },
        alt
      },
      author -> {
        _id,
        name,
        "slug": slug.current,
        image {
          asset -> {
            _id,
            url
          }
        }
      },
      categories[] -> {
        _id,
        title,
        "slug": slug.current
      },
      publishedAt,
      featured
    }`,
    { limit }
  )
}

// プロジェクト一覧取得
export async function getAllProjects(): Promise<Project[]> {
  return client.fetch(
    groq`*[_type == "project" && defined(slug.current)] | order(order asc, completedAt desc) {
      _id,
      title,
      "slug": slug.current,
      description,
      image {
        asset -> {
          _id,
          url
        }
      },
      technologies,
      projectUrl,
      githubUrl,
      completedAt,
      featured,
      order
    }`
  )
}

// 注目プロジェクト取得
export async function getFeaturedProjects(limit: number = 3): Promise<Project[]> {
  return client.fetch(
    groq`*[_type == "project" && featured == true && defined(slug.current)] | order(order asc, completedAt desc)[0...$limit] {
      _id,
      title,
      "slug": slug.current,
      description,
      image {
        asset -> {
          _id,
          url
        }
      },
      technologies,
      projectUrl,
      githubUrl,
      completedAt,
      featured,
      order
    }`,
    { limit }
  )
}

// サイト設定取得
export async function getSiteSettings(): Promise<SiteSettings | null> {
  return client.fetch(
    groq`*[_type == "siteSettings"][0] {
      _id,
      title,
      description,
      keywords,
      logo {
        asset -> {
          _id,
          url
        }
      },
      heroSection {
        catchphrase,
        subtitle,
        profileImage {
          asset -> {
            _id,
            url
          }
        }
      },
      contactInfo {
        email,
        twitterDM
      },
      socialLinks {
        twitter,
        instagram,
        youtube,
        github,
        linkedin
      }
    }`
  )
}

// カテゴリー一覧取得
export async function getAllCategories(): Promise<Category[]> {
  return client.fetch(
    groq`*[_type == "category" && defined(slug.current)] | order(title asc) {
      _id,
      title,
      "slug": slug.current,
      description
    }`
  )
}

// 投稿のSlug一覧取得（静的生成用）
export async function getAllPostSlugs(): Promise<{ slug: string }[]> {
  return client.fetch(
    groq`*[_type == "post" && defined(slug.current)] {
      "slug": slug.current
    }`
  )
}