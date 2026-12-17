import type { Metadata } from 'next'
import { Container } from '@/components/site/ui-parts'

export const metadata: Metadata = {
  title: 'Recruit ― 採用情報 | 株式会社NODE',
  description: '株式会社NODEの採用情報です。新卒採用・中途採用の各サイトからご応募いただけます。',
}

const recruitLinks = [
  { href: 'https://node-newgraduate.com/', image: '/images/recruit/left.jpg', label: '新卒採用はこちら' },
  { href: 'https://node.jbplt.jp/#recruit', image: '/images/recruit/right.jpg', label: '中途採用はこちら' },
]

export default function RecruitPage() {
  return (
    <>
      <div className="banner-overlay flex flex-col items-center gap-4 pt-12 pb-10 md:pt-14 md:pb-12">
        <p className="border-b-2 border-background pb-1 text-3xl font-bold text-background md:text-4xl">Recruit</p>
        <h1 className="text-3xl font-bold md:text-5xl">採用情報</h1>
      </div>

      <Container className="py-12 md:py-14">
        <ul className="flex flex-wrap justify-center gap-10">
          {recruitLinks.map((link) => (
            <li key={link.href} className="w-full max-w-[400px]">
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <img src={link.image || '/placeholder.svg'} alt={link.label} className="h-auto w-full" />
                <span className="sr-only">（外部サイト・新しいタブで開きます）</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </>
  )
}
