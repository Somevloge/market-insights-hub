import { Navigation } from '@/components/navigation'
import { NewsSection } from '@/components/news-section'
import { mockNews } from '@/lib/data'

export default function CryptoPage() {
  const cryptoNews = mockNews.filter(news => news.category === 'crypto')

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-20">
        <NewsSection 
          title="Crypto News"
          news={cryptoNews}
          showAll={true}
        />
      </main>
    </div>
  )
}
