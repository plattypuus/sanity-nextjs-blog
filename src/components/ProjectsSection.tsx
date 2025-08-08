'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

// サンプルデータ（後でSanityから取得）
const projects = [
  {
    id: '1',
    title: 'Eコマースサイト構築',
    description: 'Next.js と Stripe を使用したフル機能のEコマースプラットフォーム。レスポンシブデザインと高速な検索機能を実装。',
    image: '/placeholder-project-1.jpg',
    technologies: ['Next.js', 'TypeScript', 'Stripe', 'Tailwind CSS'],
    projectUrl: 'https://example-ecommerce.com',
    githubUrl: 'https://github.com/username/ecommerce',
  },
  {
    id: '2',
    title: 'タスク管理アプリ',
    description: 'React と Firebase を使用したリアルタイムタスク管理アプリ。チーム向けの共同編集機能とプッシュ通知を実装。',
    image: '/placeholder-project-2.jpg',
    technologies: ['React', 'Firebase', 'Material-UI', 'PWA'],
    projectUrl: 'https://example-tasks.com',
    githubUrl: 'https://github.com/username/task-manager',
  },
  {
    id: '3',
    title: 'ポートフォリオサイト',
    description: 'Gatsby と Contentful を使用した静的サイトジェネレーター。SEO最適化とパフォーマンスを重視したポートフォリオ。',
    image: '/placeholder-project-3.jpg',
    technologies: ['Gatsby', 'Contentful', 'GraphQL', 'Styled Components'],
    projectUrl: 'https://example-portfolio.com',
    githubUrl: 'https://github.com/username/portfolio',
  },
]

export function ProjectsSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-4 text-gray-900">
          プロジェクト・実績
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          これまでに手がけたプロジェクトの一部をご紹介します。
          様々な技術スタックを使用して、ユーザーのニーズに応えるサービスを作成してきました。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {projects.map((project) => (
            <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              {/* プロジェクト画像 */}
              <div className="aspect-video relative bg-gray-200 flex items-center justify-center">
                <div className="text-6xl text-gray-400">🖼️</div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              <CardHeader>
                <CardTitle className="text-lg">{project.title}</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-gray-600 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* 技術タグ */}
                <div className="flex flex-wrap gap-1">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* アクションボタン */}
                <div className="flex gap-2">
                  <Button size="sm" asChild>
                    <Link href={project.projectUrl} target="_blank" rel="noopener noreferrer">
                      デモ
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      GitHub
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* さらに見るボタン */}
        <div className="text-center">
          <Button variant="outline" size="lg">
            すべてのプロジェクトを見る
          </Button>
        </div>
      </div>
    </section>
  )
}