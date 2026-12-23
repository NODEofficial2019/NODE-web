import { cases } from './content'

export type BannerVisual = {
  concept: string
  alt: string
  prompt: string
}

export type SubPage = {
  slug: string
  label: string
  catch?: string
  summary: string
  foundation?: string[]
  group?: string
  banner?: string
  visual?: BannerVisual
}

export type SiteSection = {
  key: 'purpose' | 'approach' | 'lab' | 'community'
  label: string
  ja: string
  href: string
  landing?: string
  banner?: string
  visual?: BannerVisual
  eyebrow?: string
  title: string
  lead: string
  foundation?: string[]
  children: SubPage[]
}

export const sections: SiteSection[] = [
  {
    key: 'purpose',
    label: 'Purpose',
    ja: 'わたしたちが目指すもの',
    href: '/purpose',
    landing: '/purpose/purpose',
    banner: '/images/banner-purpose-top-warm.jpg',
    visual: {
      concept: '共感価値経済圏 ― ひとりの思いが、人を介して社会へ循環していく',
      alt: 'ひとりの思いから生まれた小さな光が、人と人をつなぐ細い線を伝って波紋のように広がり、やがて社会全体を包む大きな循環になっていく様子を表した抽象的なビジュアル',
      prompt:
        '抽象的で静かなコンセプトビジュアル。画面中央やや左に、温かみのある小さな光の点がひとつ。そこから柔らかな同心円の波紋が外へ広がり、波紋の上に点在する無数の小さな光（人）が、細く繊細な線でゆるやかにつながって網目（ノード）を形づくる。外側へ行くほど網目は大きく有機的になり、全体としてひとつの円環の流れを感じさせる。色はブランドのティールグリーン（#1b8399付近）を基調に、白と淡いグレーの余白を広く取る。写真ではなく、上質な紙の質感を思わせるミニマルなイラスト調。人物の顔や文字、ロゴは入れない。横長16:5、中央上部に白抜きの見出し文字が載るため、上部中央は情報量を抑えて明るめに。',
    },
    eyebrow: '共感価値経営 ― わが未知をゆく人と、共にゆく',
    title: '社会価値と経済価値を、どう両立するか。',
    lead: '数字（経済価値）と共感（社会価値）。相反しがちな両極に折り合いをつけ、価値と経済がともに循環・拡大する経営を、クライアントと共に創ります。',
    children: [
      {
        slug: 'purpose',
        label: 'Purpose',
        catch: '人の思いから、価値が巡る経営へ',
        summary: 'NODEはなぜ存在するのか。企業と働く人の思いが、顧客・パートナー・社会の共感を呼び、新しい事業とサービスとなって巡っていく ― 私たちが信じる経営のかたちと、その背景にある思想をお伝えします。',
      },
      {
        slug: 'empathy-economy',
        label: '共感価値経済圏とは',
        catch: '共感が、事業を育てる経済圏になる',
        summary: '共感はどうやって新しい需要や事業、取引の広がりに変わるのか。社員と生活者の共感から生まれた小さな成果が、組織と社会へ広がる仕組みと、従来のビジネスとの違いを解説します。',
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
    ja: '共感から、事業とサービスを創る',
    href: '/approach',
    banner: '/images/banner-approach-top.jpg',
    title: '顧客・社員・パートナー、すべての思いを数値でマネジメントし、共感経済圏の熱量を最大化。',
    lead: '共感の源泉は、人の心の機微を捉えるユーザーリサーチにあります。NODEはユーザーリサーチを起点に、「構想の具現化 → クイックウィン（数値成果の実証） → 変革への伴走」の3ステップで、ウェルビーイング×サステナビリティを経済価値へ変えていきます。',
      children: [
      {
        slug: 'services',
        label: '支援領域',
        catch: '方針を描き、顧客・社員・パートナーと事業を動かす',
        summary: 'ウェルビーイングとサステナビリティを経済価値につなげる方針を定め、お客さま・社員・パートナーとの取り組みを通じて事業の成果をつくります。リサーチは、その方針を深めるために活用します。',
      },
      {
        slug: 'process',
        label: '支援プロセス',
        catch: '構想から自走まで、ともに創りきる',
        summary: '共感の起点を見つける「構想」、新しい事業・サービスを現場で確かめる「実証」、自分たちで価値を生み続ける「実装・自走」。共創をやりきるための進め方です。',
      },
      {
        slug: 'how-we-work',
        label: 'NODE独自のアプローチ',
        catch: '組織を越えた共創で、1社ではつくれない価値を',
        summary: '思いに共感する専門家が組織を越えて集まるオープンコミュニティ型ファームと、価値・人・仲間づくりを連動させる進め方。共創を実現するNODE独自の組織形態と強みです。',
      },
    ],
  },
  {
    key: 'lab',
    label: 'Lab',
    ja: 'Cases / Insights / Dialogue',
    href: '/lab',
    banner: '/images/banner-lab-top.jpg',
    eyebrow: '共感価値経済圏を、研究し言語化する場',
    title: '共感を起点に、事業とサービスの可能性をひらく。',
    lead: '顧客・パートナー・社会のあいだにどんな共感が生まれ、どんな新しい事業・サービスが創られたのか。クライアントとの共創の実例と、それを裏づける人と市場の研究をお届けします。',
    children: [
      {
        slug: 'cases',
        group: 'Cases',
        label: '事例一覧',
        catch: 'ウェルビーイングとサステナビリティを、事業の成果へ',
        summary: '人の幸せ（ウェルビーイング）と、それを持続させる仕組み（サステナビリティ）を、どう事業とサービスの価値に変えたのか。クライアントとの共創の実例をご紹介します。',
      },
      {
        slug: 'insights',
        group: 'Insights ― 共感価値研究',
        label: '研究・レポート一覧',
        catch: '持続的な幸せが、価値になる理由を探る',
        summary: '調査レポート、コラム、視察レポート。人の心の動きと市場の変化から、ウェルビーイングとサステナビリティを経済価値につなげる道筋を探ります。',
      },
      {
        slug: 'dialogue',
        group: 'Dialogue',
        label: '対談一覧',
        catch: '幸せと持続性を、経済とどう両立するか',
        summary: '有識者との対談と、支援企業との対談。ウェルビーイングとサステナビリティを事業に実装する考え方と、現場で起きたことを語り合います。',
      },
    ],
  },
  {
    key: 'community',
    label: 'Community',
    ja: 'ともにゆく仲間',
    href: '/community',
    banner: '/images/banner-community-open.jpg',
    eyebrow: '共感でつながる、オープンコミュニティ',
    title: '共感価値経営を、ともに創るメンバー',
    lead: '中心にいるのは、実践の場を運営するCore NODE。その周りに、経済価値を支える仲間（顧問・客員、共創パートナー企業）と、社会価値を支える仲間（Well-living Lab、インターン・学生）が集まり、事業の成功と社会の豊かさを目指しています。',
    children: [],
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

export function sectionLanding(section: SiteSection) {
  return section.landing ?? section.href
}

const standalone: Record<string, string> = { contact: 'Contact', recruit: '採用情報' }

export function getTrail(pathname: string) {
  const trail: { label: string; href: string }[] = [{ label: 'トップ', href: '/' }]
  const parts = pathname.split('/').filter(Boolean)
  if (parts.length === 0) return trail
  if (standalone[parts[0]]) return [...trail, { label: standalone[parts[0]], href: `/${parts[0]}` }]

  const section = sections.find((s) => s.href === `/${parts[0]}`)
  if (!section) return trail
  trail.push({ label: section.label, href: sectionLanding(section) })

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
