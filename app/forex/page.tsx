import { Navigation } from '@/components/navigation'
import { NewsSection } from '@/components/news-section'
import { mockNews } from '@/lib/data'

export default function ForexPage() {
  const forexNews = mockNews.filter(news => news.category === 'forex')

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-20">
        <NewsSection 
          title="Forex News"
          news={forexNews}
          showAll={true}
        />
      </main>
    </div>
  )
}
