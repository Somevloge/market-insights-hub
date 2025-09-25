'use client'

import { NewsItem } from '@/components/news-item'
import { useLanguage } from '@/components/language-provider'
import { translations } from '@/lib/i18n'
import { NewsArticle } from '@/lib/data'

interface NewsSectionProps {
  title: string
  news: NewsArticle[]
  showAll?: boolean
}

export function NewsSection({ title, news, showAll = false }: NewsSectionProps) {
  const { language } = useLanguage()
  const t = translations[language]
  
  const displayNews = showAll ? news : news.slice(0, 6)
  const filteredNews = displayNews.filter(article => 
    article.language === language || article.language === 'both'
  )

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          {language === 'en' ? title : t.news[title.toLowerCase().replace(' ', '')] || title}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((article) => (
            <NewsItem key={article.id} article={article} />
          ))}
        </div>
        
        {filteredNews.length === 0 && (
          <div className="text-center text-muted-foreground">
            {t.news.noNews}
          </div>
        )}
      </div>
    </section>
  )
}
