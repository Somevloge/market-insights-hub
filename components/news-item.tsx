'use client'

import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Play, ExternalLink } from 'lucide-react'
import { NewsArticle } from '@/lib/data'
import { useLanguage } from '@/components/language-provider'
import { translations } from '@/lib/i18n'

interface NewsItemProps {
  article: NewsArticle
}

export function NewsItem({ article }: NewsItemProps) {
  const { language } = useLanguage()
  const t = translations[language]

  const getAnalysisBadgeColor = (analysis: string) => {
    switch (analysis.toLowerCase()) {
      case 'bullish':
      case 'ወደ ላይ':
        return 'bg-green-500/20 text-green-400 border-green-500/30'
      case 'bearish':
      case 'ወደ ታች':
        return 'bg-red-500/20 text-red-400 border-red-500/30'
      default:
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
    }
  }

  const title = language === 'en' ? article.title.en : article.title.am
  const summary = language === 'en' ? article.summary.en : article.summary.am
  const analysis = language === 'en' ? article.analysis.en : article.analysis.am

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg line-clamp-2">{title}</CardTitle>
          <Badge 
            variant="outline" 
            className={getAnalysisBadgeColor(analysis)}
          >
            {analysis}
          </Badge>
        </div>
        <div className="flex gap-2">
          <Badge variant="secondary" className="text-xs">
            {article.category.toUpperCase()}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {article.mediaType.toUpperCase()}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {article.mediaType === 'image' && article.mediaUrl && (
          <div className="relative h-48 w-full overflow-hidden rounded-md">
            <Image
              src={article.mediaUrl || "/placeholder.svg"}
              alt={title}
              fill
              className="object-cover"
            />
          </div>
        )}
        
        {article.mediaType === 'video' && article.mediaUrl && (
          <div className="relative h-48 w-full bg-muted rounded-md flex items-center justify-center">
            <Button variant="outline" size="lg">
              <Play className="mr-2 h-5 w-5" />
              {t.news.watchVideo}
            </Button>
          </div>
        )}
        
        <p className="text-muted-foreground text-sm line-clamp-3">
          {summary}
        </p>
        
        <Button variant="outline" size="sm" className="w-full">
          {t.news.readMore}
          <ExternalLink className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  )
}
