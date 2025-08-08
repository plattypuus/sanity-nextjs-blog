export interface Post {
  _id: string
  title: string
  slug: {
    current: string
  }
  excerpt?: string
  mainImage?: {
    asset: {
      _id: string
      url: string
    }
    alt?: string
  }
  author: Author
  categories: Category[]
  tags?: string[]
  publishedAt: string
  updatedAt?: string
  featured?: boolean
  body: Array<{
    _key: string
    _type: string
    style?: string
    children?: Array<{
      _key: string
      _type: string
      text: string
    }>
  }>
}

export interface Author {
  _id: string
  name: string
  slug: {
    current: string
  }
  image?: {
    asset: {
      _id: string
      url: string
    }
  }
  bio?: string
  jobTitle?: string
  company?: string
  skills?: string[]
  socialLinks?: {
    twitter?: string
    instagram?: string
    youtube?: string
    github?: string
    linkedin?: string
  }
}

export interface Category {
  _id: string
  title: string
  slug: {
    current: string
  }
  description?: string
}

export interface Project {
  _id: string
  title: string
  slug: {
    current: string
  }
  description: string
  image?: {
    asset: {
      _id: string
      url: string
    }
  }
  technologies: string[]
  projectUrl?: string
  githubUrl?: string
  completedAt?: string
  featured?: boolean
  order?: number
}

export interface SiteSettings {
  _id: string
  title: string
  description: string
  keywords: string[]
  logo?: {
    asset: {
      _id: string
      url: string
    }
  }
  heroSection?: {
    catchphrase: string
    subtitle: string
    profileImage?: {
      asset: {
        _id: string
        url: string
      }
    }
  }
  contactInfo?: {
    email: string
    twitterDM: string
  }
  socialLinks?: {
    twitter?: string
    instagram?: string
    youtube?: string
    github?: string
    linkedin?: string
  }
}