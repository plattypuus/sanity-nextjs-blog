import { HeroSection } from '@/components/HeroSection'
import { AboutSection } from '@/components/AboutSection'
import { ProjectsSection } from '@/components/ProjectsSection'
import { LatestPostsSection } from '@/components/LatestPostsSection'
import { getAllPosts } from '@/lib/sanity-queries'

export default async function Home() {
  // 最新記事を3件取得（注目記事がない場合に備えて通常の記事も表示）
  const allPosts = await getAllPosts()
  const latestPosts = allPosts.slice(0, 3)
  

  return (
    <div className="space-y-16 pb-16">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <LatestPostsSection posts={latestPosts} />
    </div>
  )
}
