import Image from 'next/image'
import { urlForImage } from '@/lib/sanity'
import type { SanityImageSource } from '@sanity/image-url/lib/types/types'

interface OptimizedImageProps {
  source?: SanityImageSource
  alt: string
  width: number
  height: number
  className?: string
  priority?: boolean
  placeholder?: 'blur' | 'empty'
  sizes?: string
  fill?: boolean
  quality?: number
}

export function OptimizedImage({
  source,
  alt,
  width,
  height,
  className,
  priority = false,
  placeholder = 'empty',
  sizes,
  fill = false,
  quality = 75,
}: OptimizedImageProps) {
  // フォールバック画像
  if (!source) {
    return (
      <div
        className={`bg-gray-200 flex items-center justify-center ${className}`}
        style={{ width, height }}
      >
        <span className="text-gray-400 text-4xl">🖼️</span>
      </div>
    )
  }

  try {
    const imageUrl = urlForImage(source)
      .width(width)
      .height(height)
      .format('webp')
      .quality(quality)
      .url()

    return (
      <Image
        src={imageUrl}
        alt={alt}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        fill={fill}
        className={className}
        priority={priority}
        placeholder={placeholder}
        sizes={sizes}
        quality={quality}
        loading={priority ? 'eager' : 'lazy'}
      />
    )
  } catch (error) {
    console.error('Image optimization error:', error)
    
    // エラー時のフォールバック
    return (
      <div
        className={`bg-gray-200 flex items-center justify-center ${className}`}
        style={{ width, height }}
      >
        <span className="text-gray-400 text-4xl">🖼️</span>
      </div>
    )
  }
}

// ブログ記事用画像コンポーネント
export function BlogImage({
  source,
  alt,
  className = 'w-full h-auto',
  priority = false,
}: {
  source?: SanityImageSource
  alt: string
  className?: string
  priority?: boolean
}) {
  return (
    <OptimizedImage
      source={source}
      alt={alt}
      width={800}
      height={450}
      className={className}
      priority={priority}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 800px"
    />
  )
}

// ヒーロー画像コンポーネント
export function HeroImage({
  source,
  alt,
  className = 'w-full h-full object-cover',
}: {
  source?: SanityImageSource
  alt: string
  className?: string
}) {
  return (
    <OptimizedImage
      source={source}
      alt={alt}
      width={1200}
      height={630}
      className={className}
      priority={true}
      sizes="100vw"
      quality={85}
    />
  )
}

// プロフィール画像コンポーネント
export function ProfileImage({
  source,
  alt,
  size = 'md',
  className,
}: {
  source?: SanityImageSource
  alt: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}) {
  const sizes = {
    sm: { width: 64, height: 64 },
    md: { width: 128, height: 128 },
    lg: { width: 256, height: 256 },
  }

  const { width, height } = sizes[size]

  return (
    <OptimizedImage
      source={source}
      alt={alt}
      width={width}
      height={height}
      className={`rounded-full ${className}`}
      sizes={`${width}px`}
    />
  )
}