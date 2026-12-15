import { cases } from './content'

export type BannerVisual = {
  concept: string
  alt: string
  prompt: string
}

export type SubPage = {
  slug: string
  label: string
  summary: string
  group?: string
  banner?: string
  visual?: BannerVisual
}

export type SiteSection = {
  key: 'purpose' | 'approach' | 'lab' | 'community'
  label: string
  ja: string
  href: string
  banner?: string
  visual?: BannerVisual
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
    visual: {
      concept: '共感価値経済圏 ― ひとりの思いが、人を介して社会へ循環していく',
      alt: 'ひとりの思いから生まれた小さな光が、人と人をつなぐ細い線を伝って波紋のように広がり、やがて社会全体を包む大きな循環になっていく様子を表した抽象的なビジュアル',
      prompt:
        '抽象的で静かなコンセプトビジュアル。画面中央やや左に、温かみのある小さな光の点がひとつ。そこから柔らかな同心円の波紋が外へ広がり、波紋の上に点在する無数の小さな光（人）が、細く繊細な線でゆるやかにつながって網目（ノード）を形づくる。外側へ行くほど網目は大きく有機的になり、全体としてひとつの円環の流れを感じさせる。色はブランドのティールグリーン（#1b8399付近）を基調に、白と淡いグレーの余白を広く取る。写真ではなく、上質な紙の質感を思わせるミニマルなイラスト調。人物の顔や文字、ロゴは入れない。横長16:5、中央上部に白抜きの見出し文字が載るため、上部中央は情報量を抑えて明るめに。',
    },
    title: 'わが未知をゆく人と、ともにゆく',
    lead: '企業は、合理性だけを追う組織ではなく、人々の幸せを広く生み出すための組織である。NODEはそう信じ、人の思いと共感を経営の中心に据えることで、社会価値と経済価値が循環する世界をつくります。',
    children: [
      {
        slug: 'purpose',
        label: 'パーパス',
        summary: 'NODEはなぜ存在するのか。人の思いが共感を生み、事業と社会の豊かさへと循環していく ― 私たちが信じる経営のかたちと、その背景にある思想をお伝えします。',
      },
      {
        slug: 'empathy-economy',
        label: '共感価値経済圏とは',
        summary: '共感はどうやって売上や推奨、取引の拡大に変わるのか。従来のマーケティングとの違いと、実際のビジネスで鍵となる仕組み・キーワードを解説します。',
        visual: {
          concept: '共感の経路 ― 社員を起点に、顧客・取引先・社会へ広がり、成果として還ってくる',
          alt: '中心にいる社員から、家族・友人、取引先、社会へと共感が光の流れとして同心円状に伝わり、その流れが再び中心へと還ってくる循環を表した抽象的なビジュアル',
          prompt:
            '抽象的なインフォグラフィック調のコンセプトビジュアル。中央に温かな光を放つ小さな核（社員）。そこから3層の同心円が広がり、内側から「家族・友人」「取引先」「社会」を思わせる光の粒の集まりが配置される。核から外へ向かう細い光の流れと、外から核へ還ってくる流れが、ゆるやかな螺旋を描いて循環している。左右で流れの表情をわずかに変え、片側は人と人のつながり（BtoC）、もう片側は企業と企業のつながり（BtoB）を感じさせる。色はティールグリーン（#1b8399付近）と白、淡いグレーのみ。文字・ロゴ・人物の顔は入れない。横長16:5、上部中央は見出しが載るため明るく余白を残す。',
        },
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
        slug: 'open-community',
        label: 'オープンコミュニティ型ファーム',
        summary: '知恵と人材を抱え込まず、組織を超えて集まる。答えを納品するのではなく、変革を自走できる組織をともにつくるファームのあり方です。',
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
