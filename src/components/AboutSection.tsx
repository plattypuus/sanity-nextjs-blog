import { Card, CardContent } from '@/components/ui/card'

export function AboutSection() {
  const skills = [
    'JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js',
    'Python', 'AWS', 'Docker', 'Git', 'SQL'
  ]

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 text-gray-900">
          自己紹介
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 経歴・背景 */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">経歴・背景</h3>
              <div className="space-y-4 text-gray-700">
                <p>
                  5年以上のWeb開発経験を持つフルスタックエンジニアです。
                  スタートアップから大企業まで、様々な規模のプロジェクトに携わってきました。
                </p>
                <p>
                  特にフロントエンド技術とユーザーエクスペリエンスの向上に情熱を注いでおり、
                  モダンなウェブ技術を駆使して価値のあるサービスを作り続けています。
                </p>
                <div className="pt-4">
                  <h4 className="font-medium mb-2">現在の役職</h4>
                  <p className="text-sm">シニアフロントエンドエンジニア @ Tech Company</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* スキル・技術 */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">スキル・技術</h3>
              <div className="space-y-4">
                <p className="text-gray-700">
                  主に以下の技術を使用して開発を行っています：
                </p>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <p className="text-gray-700 pt-2">
                  新しい技術の学習にも積極的で、
                  常に業界のトレンドをキャッチアップしています。
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* ミッション・価値観 */}
        <div className="mt-8">
          <Card>
            <CardContent className="p-6 text-center">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">ミッション・価値観</h3>
              <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto">
                「テクノロジーで人々の生活をより豊かに」をモットーに、
                ユーザーが本当に必要とするサービスを作ることを心がけています。
                また、知識の共有と技術コミュニティへの貢献も大切にしており、
                このブログもその一環として運営しています。
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}