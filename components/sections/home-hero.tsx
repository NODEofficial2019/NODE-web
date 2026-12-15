import Link from 'next/link'
import { ArrowRight, ArrowUp, BarChart3, Database, Target, Users } from 'lucide-react'
import { Container } from '@/components/site/ui-parts'

const insightLayer = [
  { icon: Target, label: 'マーケティング' },
  { icon: Users, label: '生活者リサーチ' },
  { icon: BarChart3, label: 'データ分析' },
  { icon: Database, label: 'AI・データ基盤' },
]

const proofs = [
  { title: '人を深く理解する', body: '生活者リサーチとマーケティングの知見で、共感される価値の起点を見つける' },
  { title: 'データで確かめる', body: 'アクセスログや顧客データを統合・分析し、課題の抽出と改善を回す' },
  { title: '事業として成り立たせる', body: '構想から実証、実装・自走まで、成果が出るまで伴走する' },
]

function StackLabel({ children }: { children: React.ReactNode }) {
  return <span className="font-condensed text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">{children}</span>
}

function HeroStack() {
  return (
    <div className="flex flex-col gap-2" aria-label="NODEの支援の構造" role="group">
      <StackLabel>Outcome</StackLabel>
      <div className="flex flex-col gap-1 bg-primary p-5 text-primary-foreground">
        <span className="text-xl font-bold">事業・サービス創造</span>
        <span className="text-xs opacity-90">共感され、選ばれ続ける新しい事業</span>
      </div>
      <ArrowUp className="mx-auto size-4 text-primary" aria-hidden="true" />
      <StackLabel>Theme</StackLabel>
      <div className="grid grid-cols-2 gap-2">
        <span className="border border-primary px-3 py-3 text-sm font-bold text-primary">共創</span>
        <span className="border border-primary px-3 py-3 text-sm font-bold text-primary">ウェルビーイング</span>
      </div>
      <ArrowUp className="mx-auto size-4 text-primary" aria-hidden="true" />
      <StackLabel>Insight</StackLabel>
      <ul className="grid grid-cols-2 gap-2">
        {insightLayer.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-2 bg-muted px-3 py-3 text-sm">
            <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="border-b">
      <Container className="grid gap-12 py-14 md:grid-cols-[1.5fr_1fr] md:items-center md:gap-14 md:py-20">
        <div className="flex flex-col gap-8">
          <p className="flex items-center gap-3 font-condensed text-sm font-medium tracking-[0.2em] text-primary uppercase">
            <span className="h-px w-8 bg-primary" aria-hidden="true" />
            Marketing × Data × Business Creation
          </p>
          <h1 id="hero-title" className="text-3xl leading-snug font-bold md:text-4xl md:leading-snug xl:text-5xl xl:leading-tight">
            <span className="inline-block">人の心とデータを</span>
            <span className="inline-block">読み解き、</span>
            <br />
            <span className="inline-block">新しい時代の</span>
            <span className="inline-block">事業・サービスを、</span>
            <br />
            <span className="inline-block text-primary">ともに創る。</span>
          </h1>
          <p className="max-w-xl leading-relaxed text-pretty">
            NODEは、マーケティングとデータ分析の知見を活かし、企業の新しい事業・サービスの創造を、構想から実証、実装・自走まで支援するパートナーです。
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/approach/services"
              className="flex h-12 items-center justify-between gap-6 bg-primary px-6 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
            >
              支援領域を見る
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="flex h-12 items-center justify-between gap-6 border border-foreground px-6 text-sm font-bold transition-colors hover:bg-foreground hover:text-background"
            >
              相談する
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <HeroStack />
      </Container>
      <Container>
        <ul className="grid border-t md:grid-cols-3">
          {proofs.map((p) => (
            <li key={p.title} className="flex flex-col gap-1 border-b py-6 md:border-b-0 md:border-l md:px-6 md:first:border-l-0 md:first:pl-0">
              <span className="font-bold">{p.title}</span>
              <span className="text-sm leading-relaxed text-muted-foreground">{p.body}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
