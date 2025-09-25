export interface NewsArticle {
  id: string
  title: {
    en: string
    am: string
  }
  summary: {
    en: string
    am: string
  }
  category: 'crypto' | 'forex'
  mediaType: 'text' | 'image' | 'video'
  mediaUrl?: string
  analysis: {
    en: 'Bullish' | 'Bearish' | 'Neutral'
    am: 'ወደ ላይ' | 'ወደ ታች' | 'መካከለኛ'
  }
  language: 'en' | 'am' | 'both'
  timestamp: string
}

export const mockNews: NewsArticle[] = [
  {
    id: '1',
    title: {
      en: 'Bitcoin Reaches New All-Time High',
      am: 'ቢትኮይን አዲስ ከፍተኛ ዋጋ ደረሰ'
    },
    summary: {
      en: 'Bitcoin has surged to a new all-time high of $75,000, driven by institutional adoption and favorable regulatory developments.',
      am: 'ቢትኮይን በተቋማዊ ተቀባይነት እና ጥሩ የህግ ለውጦች ምክንያት ወደ አዲስ ከፍተኛ ዋጋ $75,000 ደርሷል።'
    },
    category: 'crypto',
    mediaType: 'image',
    mediaUrl: '/placeholder.svg?height=300&width=400',
    analysis: {
      en: 'Bullish',
      am: 'ወደ ላይ'
    },
    language: 'both',
    timestamp: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    title: {
      en: 'EUR/USD Shows Strong Momentum',
      am: 'EUR/USD ጠንካራ እንቅስቃሴ አሳይቷል'
    },
    summary: {
      en: 'The EUR/USD pair has gained significant momentum following positive economic data from the Eurozone.',
      am: 'EUR/USD ጥንዶች ከዩሮ ዞን አወንታዊ የኢኮኖሚ መረጃ በኋላ ጠቃሚ እንቅስቃሴ አግኝተዋል።'
    },
    category: 'forex',
    mediaType: 'text',
    analysis: {
      en: 'Bullish',
      am: 'ወደ ላይ'
    },
    language: 'both',
    timestamp: '2024-01-15T09:15:00Z'
  },
  {
    id: '3',
    title: {
      en: 'Ethereum 2.0 Staking Rewards Analysis',
      am: 'ኢቴሪየም 2.0 ስቴኪንግ ሽልማት ትንተና'
    },
    summary: {
      en: 'A comprehensive analysis of Ethereum 2.0 staking rewards and their impact on the broader crypto market.',
      am: 'የኢቴሪየም 2.0 ስቴኪንግ ሽልማቶች እና በሰፊው የክሪፕቶ ገበያ ላይ ያላቸው ተጽእኖ ሰፊ ትንተና።'
    },
    category: 'crypto',
    mediaType: 'video',
    mediaUrl: 'https://example.com/ethereum-analysis.mp4',
    analysis: {
      en: 'Neutral',
      am: 'መካከለኛ'
    },
    language: 'both',
    timestamp: '2024-01-15T08:45:00Z'
  },
  {
    id: '4',
    title: {
      en: 'GBP/USD Faces Resistance at Key Level',
      am: 'GBP/USD በቁልፍ ደረጃ ተቃውሞ ገጠመው'
    },
    summary: {
      en: 'The British Pound struggles against the US Dollar as it encounters strong resistance at the 1.2800 level.',
      am: 'የብሪታንያ ፓውንድ በ1.2800 ደረጃ ጠንካራ ተቃውሞ ሲገጥመው ከአሜሪካ ዶላር ጋር ይታገላል።'
    },
    category: 'forex',
    mediaType: 'image',
    mediaUrl: '/placeholder.svg?height=300&width=400',
    analysis: {
      en: 'Bearish',
      am: 'ወደ ታች'
    },
    language: 'both',
    timestamp: '2024-01-15T07:20:00Z'
  },
  {
    id: '5',
    title: {
      en: 'DeFi Protocol Launches New Yield Farming Program',
      am: 'DeFi ፕሮቶኮል አዲስ የምርት እርሻ ፕሮግራም ጀመረ'
    },
    summary: {
      en: 'A major DeFi protocol has announced a new yield farming program offering attractive returns for liquidity providers.',
      am: 'ዋና DeFi ፕሮቶኮል ለፈሳሽነት አቅራቢዎች ማራኪ ተመላሾችን የሚሰጥ አዲስ የምርት እርሻ ፕሮግራም አስታውቋል።'
    },
    category: 'crypto',
    mediaType: 'text',
    analysis: {
      en: 'Bullish',
      am: 'ወደ ላይ'
    },
    language: 'both',
    timestamp: '2024-01-15T06:00:00Z'
  },
  {
    id: '6',
    title: {
      en: 'USD/JPY Technical Analysis Update',
      am: 'USD/JPY ቴክኒካል ትንተና ዝማኔ'
    },
    summary: {
      en: 'Latest technical analysis suggests USD/JPY may test support levels as market sentiment shifts.',
      am: 'የቅርብ ጊዜ ቴክኒካል ትንተና USD/JPY የገበያ ስሜት ሲቀየር የድጋፍ ደረጃዎችን ሊሞክር እንደሚችል ይጠቁማል።'
    },
    category: 'forex',
    mediaType: 'video',
    mediaUrl: 'https://example.com/usdjpy-analysis.mp4',
    analysis: {
      en: 'Bearish',
      am: 'ወደ ታች'
    },
    language: 'both',
    timestamp: '2024-01-15T05:30:00Z'
  },
  {
    id: '7',
    title: {
      en: 'Altcoin Season: Top Performers This Week',
      am: 'የአልትኮይን ወቅት፡ በዚህ ሳምንት ከፍተኛ አፈጻጸም ያሳዩ'
    },
    summary: {
      en: 'Several altcoins have shown exceptional performance this week, outpacing Bitcoin and Ethereum gains.',
      am: 'በርካታ አልትኮይኖች በዚህ ሳምንት ልዩ አፈጻጸም አሳይተዋል፣ የቢትኮይን እና ኢቴሪየም ትርፍ አልፈዋል።'
    },
    category: 'crypto',
    mediaType: 'image',
    mediaUrl: '/placeholder.svg?height=300&width=400',
    analysis: {
      en: 'Bullish',
      am: 'ወደ ላይ'
    },
    language: 'both',
    timestamp: '2024-01-14T22:15:00Z'
  },
  {
    id: '8',
    title: {
      en: 'Central Bank Digital Currencies Update',
      am: 'የማዕከላዊ ባንክ ዲጂታል ምንዛሬዎች ዝማኔ'
    },
    summary: {
      en: 'Multiple central banks are accelerating their CBDC development programs, potentially impacting traditional forex markets.',
      am: 'በርካታ ማዕከላዊ ባንኮች የCBDC ልማት ፕሮግራማቸውን እያፋጠኑ ነው፣ ይህም በባህላዊ የፎሬክስ ገበያዎች ላይ ተጽእኖ ሊያሳድር ይችላል።'
    },
    category: 'forex',
    mediaType: 'text',
    analysis: {
      en: 'Neutral',
      am: 'መካከለኛ'
    },
    language: 'both',
    timestamp: '2024-01-14T20:45:00Z'
  }
]
