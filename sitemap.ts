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
    lead: 'ともにゆく先は、共感価値経済圏。人の感情・情熱・共感を経営の中心に据え、社会価値と経済価値が循環する世界をつくります。',
    children: [
      {
        slug: 'purpose',
        label: 'パーパス',
        summary: '「わが未知をゆく人と、ともにゆく」。スローガン止まりにせず、時代背景とセットでお伝えします。',
      },
      {
        slug: 'empathy-economy',
        label: '共感価値経済圏とは',
        summary: '「理念・思い → 社員・顧客の共感 → 体験・収益 → 人への再投資」が回る循環モデルです。',
      },
      {
        slug: 'open-community',
        label: 'オープンコミュニティ型ファームとは',
        summary: '正解を納品するのではなく、変化に寄り添い、自走を支援するファームのあり方です。',
      },
    ],
  },
  {
    key: 'approach',
    label: 'Approach',
    ja: '共感と成果をCXで繋ぐ',
    href: '/approach',
    banner: '/images/banner-approach.jpeg',
    title: '共感と成果を、CXで繋ぐ',
    lead: 'ユーザリサーチから指標設計、実証、そして自走まで。共感と成果を両立させるための道筋を、トータルで伴走します。',
    children: [
      {
        slug: 'cx-connect',
        label: 'CXで繋ぐ',
        summary: '社会によいことと、会社の成果。その間を、お客様の体験（CX）でつなぎます。',
      },
      {
        slug: 'strengths',
        label: 'NODEの強み',
        summary: '共感を成果につなげるために、NODEが得意としていることをご紹介します。',
      },
      {
        slug: 'domains',
        label: '4つの支援領域',
        summary: 'ユーザリサーチからEXの活性化まで、4つの支援領域。どの課題にどの領域が効くかがひと目でわかります。',
      },
      {
        slug: 'kpi',
        label: '新しいKPI（3つの価値）',
        summary: '経済価値・顧客価値・従業員価値の3軸で、収益と共感の両面を測ります。',
      },
      {
        slug: 'process',
        label: '構想 → 実証 → 自走',
        summary: 'プロトタイピング検証とPDCAを通じて、クライアント自身が回せるようになるまでトータルで伴走します。',
      },
      {
        slug: 'discussion',
        label: '方針立案ディスカッション',
        summary: '発注・RFPを前提にしない、課題の整理と論点出しの場です。',
      },
      {
        slug: 'cx-ex',
        label: 'CX／EX／共創コンサル',
        summary: '社員のやりがい（EX）と顧客の共感・感謝（CX）が響き合う仕組みづくりと共創推進。',
      },
      {
        slug: 'package',
        label: 'サービス・パッケージ',
        summary: 'NODEのサービスと、小さく始められるお試しメニュー、テーマに合わせた進め方をご紹介します。',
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
    lead: '人の心の動きを探る研究（Insights）と、現場で成果を出した事例（Cases）。NODEのラボで生まれた知見をお届けします。',
    children: [
      {
        slug: 'cases',
        group: 'Cases ― 成果で証明する',
        label: '事例一覧',
        summary: '「共感価値経営」「ウェルビーイング」「CX×EX循環」などのタグで絞り込め、詳細は共通の型で読めます。',
      },
      {
        slug: 'insights/reports',
        group: 'Insights ― 共感価値研究',
        label: '調査レポート・記事',
        summary: 'ラボの実験・研究の背景とつなげた、共感価値や心の動きを探る研究・知見です。',
        banner: '/images/banner-insights.jpeg',
      },
      {
        slug: 'insights/jason',
        group: 'Insights ― 共感価値研究',
        label: 'ジェイソンレポート',
        summary: '時代の変化や生活者・市場のリアルなインサイトを、独自の切り口で捉える研究・分析レポートです。',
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
    title: '熱源と火種が、組織を超えて集まる',
    lead: '創造は伝染する。事業テーマごとに多様なプロフェッショナルが組織を超えて集まり、現場での協働を通じて感動を分かち合います。',
    children: [
      {
        slug: 'advisors',
        label: '顧問・客員／経営陣',
        summary: '経営と現場の両方を知る熱源として、変革の方向性をともに描きます。',
      },
      {
        slug: 'partners',
        label: '共同設立会社・パートナー',
        summary: '強みを持ち寄り、共感価値経済圏をともに広げる共創パートナーです。',
      },
      {
        slug: 'social-entrepreneurs',
        label: '社会起業家ネットワーク（Well-living LAB）',
        summary: '社会価値寄りの取り組みとして、NODE事業体とは切り分けて育てているネットワークです。',
      },
      {
        slug: 'consultants',
        label: 'NODEコンサルタント',
        summary: '現場に入り込み、クライアントとともに汗をかく火種となるメンバーです。',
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
