'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { LanguageToggle } from '@/components/language-toggle'
import { useLanguage } from '@/components/language-provider'
import { translations } from '@/lib/i18n'
import { TrendingUp } from 'lucide-react'

export function Navigation() {
  const pathname = usePathname()
  const { language } = useLanguage()
  const t = translations[language]

  const navItems = [
    { href: '/', label: t.nav.home },
    { href: '/crypto', label: t.nav.crypto },
    { href: '/forex', label: t.nav.forex },
    { href: '#', label: t.nav.blockchain, disabled: true },
    { href: '#', label: t.nav.tech, disabled: true },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <TrendingUp className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">{t.nav.title}</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  pathname === item.href
                    ? 'text-primary'
                    : item.disabled
                    ? 'text-muted-foreground cursor-not-allowed'
                    : 'text-muted-foreground'
                }`}
              >
                {item.label}
                {item.disabled && (
                  <span className="ml-1 text-xs bg-muted px-1 py-0.5 rounded">
                    {t.nav.comingSoon}
                  </span>
                )}
              </Link>
            ))}
          </div>

          <LanguageToggle />
        </div>
      </div>
    </nav>
  )
}
