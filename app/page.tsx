import { Navigation } from '@/components/navigation'
import { HeroSection } from '@/components/hero-section'
import { MarketCharts } from '@/components/market-charts'
import { NewsSection } from '@/components/news-section'
import { mockNews } from '@/lib/data'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <MarketCharts />
        <NewsSection 
          title="Recent Market News"
          news={mockNews}
          showAll={true}
        />
      </main>
    </div>
  )
}
