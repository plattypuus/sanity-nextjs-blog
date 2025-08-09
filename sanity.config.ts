import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import { visionTool } from '@sanity/vision'
import { colorInput } from '@sanity/color-input'

// スキーマ定義
const postSchema = {
  name: 'post',
  title: 'ブログ投稿',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'タイトル',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'スラッグ',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'excerpt',
      title: '抜粋',
      type: 'text',
      rows: 3,
    },
    {
      name: 'body',
      title: '本文',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: '通常', value: 'normal' },
            { title: 'H1', value: 'h1' },
            { title: 'H2', value: 'h2' },
            { title: 'H3', value: 'h3' },
            { title: '引用', value: 'blockquote' },
          ],
          marks: {
            decorators: [
              { title: '太字', value: 'strong' },
              { title: '斜体', value: 'em' },
              { title: 'アンダーライン', value: 'underline' },
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'リンク',
                fields: [
                  {
                    name: 'href',
                    type: 'url',
                    title: 'URL',
                  },
                ],
              },
            ],
          },
        },
      ],
    },
    {
      name: 'publishedAt',
      title: '公開日時',
      type: 'datetime',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'featured',
      title: '注目記事',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'categories',
      title: 'カテゴリー',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'category' }] }],
    },
    {
      name: 'tags',
      title: 'タグ',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
    },
    {
      name: 'author',
      title: '著者',
      type: 'reference',
      to: [{ type: 'author' }],
    },
    {
      name: 'updatedAt',
      title: '更新日時',
      type: 'datetime',
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'excerpt',
      media: 'mainImage',
    },
  },
  orderings: [
    {
      title: '公開日時（新しい順）',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
    {
      title: 'タイトル（A-Z）',
      name: 'titleAsc',
      by: [{ field: 'title', direction: 'asc' }],
    },
  ],
}

const categorySchema = {
  name: 'category',
  title: 'カテゴリー',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'タイトル',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'スラッグ',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'description',
      title: '説明',
      type: 'text',
      rows: 2,
    },
    {
      name: 'color',
      title: 'カラー',
      type: 'color',
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'description',
    },
  },
}

const authorSchema = {
  name: 'author',
  title: '著者',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: '名前',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'スラッグ',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'bio',
      title: '自己紹介',
      type: 'text',
      rows: 3,
    },
    {
      name: 'email',
      title: 'メールアドレス',
      type: 'email',
    },
    {
      name: 'website',
      title: 'ウェブサイト',
      type: 'url',
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'bio',
    },
  },
}

export default defineConfig({
  name: 'default',
  title: 'My Blog CMS',
  
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'zwoqe3l3',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  
  plugins: [
    deskTool(),
    visionTool(),
    colorInput(),
  ],
  
  schema: {
    types: [postSchema, categorySchema, authorSchema],
  },
  
  // スタジオUI設定
  studio: {
    components: {},
  },
  
  // データセット設定
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'zwoqe3l3',
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  },
})