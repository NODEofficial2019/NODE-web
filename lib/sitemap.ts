import { cases } from './content'

export type SubPage = {
  slug: string
  label: string
  summary: string
  group?: string
  banner?: string
}

export type SiteSection = {
  key: 'purpose' | 'approach' | 'lab' | 'community'
  label: string
  ja: string
  href: string
  banner: string
  title: string
  lead: string
  children: SubPage[]
}

export const sections: SiteSection[] = [
  {
    key: 'purpose',
    label: 'Purpose',
    ja: '共感価値経済圏について',
    href: '/purpose',
    banner: '/images/banner-about.jpeg',
    title: 'わが未知をゆく人と、ともにゆく',
    lead: '企業は、合理性だけを追う組織ではなく、人々の幸せを広く生み出すための組織である。NODEはそう信じ、人の思いと共感を経営の中心に据えることで、社会価値と経済価値が循環する世界をつくります。',
    children: [
      {
        slug: 'purpose',
        label: 'パーパス',
        summary: '「わが未知をゆく人と、ともにゆく」。AI時代に、なぜ経営の要が「人」に戻ってくるのか。その背景とNODEの覚悟をお伝えします。',
      },
      {
        slug: 'empathy-economy',
        label: '共感価値経済圏とは',
        summary: '社員の熱量がお客さま・取引先・社会へと伝わり、事業成果として返ってくる。共感が成長を生む循環の考え方です。',
      },
      {
        slug: 'open-community',
        label: 'オープンコミュニティ型ファームとは',
        summary: '知恵と人材を抱え込まず、組織を超えて集まる。答えを納品するのではなく、変革を自走できる組織をともにつくるファームのあり方です。',
      },
    ],
  },
  {
    key: 'approach',
    label: 'Approach',
    ja: 'パーパスを事業成果へ',
    href: '/approach',
    banner: '/images/banner-approach.jpeg',
    title: 'パーパスを、事業成果へ',
    lead: '掲げた思いを、売上・利益、お客さまの推奨、社員のやりがいという「目に見える成果」へ。変革の構想から実証、そして社内で自走できる状態まで、経営のパートナーとして伴走します。',
    children: [
      {
        slug: 'cx-connect',
        label: '共感を成果につなぐ',
        summary: '「社会によいこと」と「会社の成果」は両立できる。その間を、お客さまと社員が体験する価値でつなぎます。',
      },
      {
        slug: 'strengths',
        label: 'NODEの強み',
        summary: '経営の言葉と現場の実感、その両方を行き来しながら変革を成果まで運ぶ。NODEが選ばれる理由です。',
      },
      {
        slug: 'domains',
        label: '4つの支援領域',
        summary: 'いま抱えている経営・事業の悩みから、効く支援領域がひと目でわかります。',
      },
      {
        slug: 'kpi',
        label: '新しい経営指標（3つの価値）',
        summary: '経済価値に、顧客価値と従業員価値を加えた3つのものさしで、共感への投資を成果として説明できるようにします。',
      },
      {
        slug: 'process',
        label: '構想 → 実証 → 自走',
        summary: '小さく試し、実際の事業の場で成果を証明し、社内で回せるようになるまで。変革を「やりきる」ための進め方です。',
      },
      {
        slug: 'discussion',
        label: '経営課題ディスカッション',
        summary: '発注やRFPを前提にしない、経営・事業の悩みを整理し、論点を洗い出す壁打ちの場です。',
      },
      {
        slug: 'cx-ex',
        label: '価値・人・仲間づくりの支援',
        summary: 'お客さまへの価値づくり（CX）、社員の人づくり（EX）、共創先との仲間づくり。3つを連動させて共感の循環を生み出します。',
      },
      {
        slug: 'package',
        label: 'サービス・パッケージ',
        summary: '経営テーマに合わせた進め方と、小さく始めて手ごたえを確かめられるお試しメニューをご紹介します。',
      },
    ],
  },
  {
    key: 'lab',
    label: 'Lab',
    ja: 'Insights / Cases',
    href: '/lab',
    banner: '/images/banner-cases.jpeg',
    title: '研究と実践で、共感価値を確かめる',
    lead: '人の幸せや心の動きを探る研究（Insights）と、経営の現場で成果を出した変革の実例（Cases）。共感が事業の成果につながることを、研究と実践の両面から確かめています。',
    children: [
      {
        slug: 'cases',
        group: 'Cases ― 成果で証明する',
        label: '事例一覧',
        summary: 'どんな経営課題に、どう向き合い、何が変わったのか。「背景・アプローチ・成果・学び」の共通の型でお読みいただけます。',
      },
      {
        slug: 'insights/reports',
        group: 'Insights ― 共感価値研究',
        label: '調査レポート・記事',
        summary: 'ウェルビーイング調査や海外視察などを通じて、これからの経営に必要な「人」の理解を深める研究と知見です。',
        banner: '/images/banner-insights.jpeg',
      },
      {
        slug: 'insights/jason',
        group: 'Insights ― 共感価値研究',
        label: 'ジェイソンレポート',
        summary: '時代の変化と生活者の本音を独自の切り口で読み解き、経営・事業の「次の一手」につなげる研究レポートです。',
        banner: '/images/banner-insights.jpeg',
      },
    ],
  },
  {
    key: 'community',
    label: 'Community',
    ja: 'ともにゆく仲間',
    href: '/community',
    banner: '/images/banner-community.jpeg',
    title: '志を同じくする人と企業が、組織を超えて集まる',
    lead: 'NODEにとって、人の幸せを事業の目的とする企業・パートナー・志ある人材は、すべてお客さまであり仲間です。テーマごとに組織や年代を超えて集まり、知恵と情熱と苦労を分かち合いながら、変革を成果へと運びます。',
    children: [
      {
        slug: 'advisors',
        label: '顧問・客員／経営陣',
        summary: '企業経営の最前線を歩んできた経営者・実務家が、変革の方向性と覚悟をともに描きます。',
      },
      {
        slug: 'partners',
        label: '共同設立会社・パートナー',
        summary: '1社では生み出せない価値を、強みを持ち寄ってともにつくる共創パートナーです。',
      },
      {
        slug: 'social-entrepreneurs',
        label: '社会起業家ネットワーク（Well-living LAB）',
        summary: '社会課題に向き合う起業家とつながり、社会価値を生み出す取り組みを、NODEの事業とは切り分けて育てています。',
      },
      {
        slug: 'consultants',
        label: 'NODEコンサルタント',
        summary: '経営と現場の間に立ち、クライアントの社員とともに汗をかきながら、変革を成果まで運ぶメンバーです。',
      },
    ],
  },
]

export function getSection(key: SiteSection['key']) {
  return sections.find((s) => s.key === key)!
}

export function getChild(section: SiteSection, slug: string) {
  return section.children.find((c) => c.slug === slug)
}

export function childHref(section: SiteSection, child: SubPage) {
  return `${section.href}/${child.slug}`
}

const standalone: Record<string, string> = { about: 'About', contact: 'Contact' }

export function getTrail(pathname: string) {
  const trail: { label: string; href: string }[] = [{ label: 'トップ', href: '/' }]
  const parts = pathname.split('/').filter(Boolean)
  if (parts.length === 0) return trail
  if (standalone[parts[0]]) return [...trail, { label: standalone[parts[0]], href: `/${parts[0]}` }]

  const section = sections.find((s) => s.href === `/${parts[0]}`)
  if (!section) return trail
  trail.push({ label: section.label, href: section.href })

  const rest = parts.slice(1)
  if (rest.length === 0) return trail
  const caseDetail = section.key === 'lab' && rest[0] === 'cases' && rest[1]
  const child = getChild(section, caseDetail ? 'cases' : rest.join('/'))
  if (child) trail.push({ label: child.label, href: childHref(section, child) })
  if (caseDetail) {
    const c = cases.find((x) => x.id === rest[1])
    if (c) trail.push({ label: c.client, href: pathname })
  }
  return trail
}
