import { Fragment } from 'react'
import { ArrowRight } from 'lucide-react'
import { OpenCommunityContent, StrengthsContent } from '@/components/sections/approach-blocks'
import { ProcessStepper } from '@/components/sections/process-stepper'
import { RelatedCaseCards } from '@/components/sections/related-cases'
import { ServiceSystem } from '@/components/sections/service-system'
import { SubHeading, TextLink, NoOrphan, Phrases } from '@/components/site/ui-parts'
import { serviceMenus } from '@/lib/content'

const approachSteps = [
  { label: '構想の具現化', body: 'リサーチで捉えた顧客・社員の機微から、方針と変革の構想を描く。' },
  { label: 'クイックウィン', body: '小さく試し、数値成果として効果を実証する。' },
  { label: '変革への伴走', body: '成果を起点に経営陣と全社を巻き込み、自走まで伴走する。' },
]

const researchRoles: Record<string, string> = {
  '01': 'リサーチで捉えた顧客・社員の機微をもとに、どんな人に、どんな共感を、どんな数字で届けるかを定めます。',
  '02': 'お客さまの情緒・機微から体験を設計し、プロトタイプと実証実験で数値成果につなげます。',
  '03': '社員の思いや変革意欲を可視化し、やりがいと変革を推進するチームを育てます。',
  '04': '生活者の共感を起点に、思いの近い企業と価値を持ち寄り、共感価値経済圏を広げます。',
}

export function ApproachIntro() {
  return (
    <>
      <section aria-labelledby="approach-steps" className="flex flex-col gap-6">
        <div id="approach-steps">
          <SubHeading>ユーザーリサーチを起点にした3ステップ</SubHeading>
        </div>
        <ol className="grid gap-3 lg:grid-cols-[minmax(0,0.9fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-stretch">
          <li className="flex flex-col justify-center gap-1 border-2 border-primary bg-background p-5">
            <span className="text-xs font-bold text-muted-foreground">起点｜共感の源泉</span>
            <span className="text-lg font-bold text-primary">ユーザーリサーチ</span>
            <span className="text-sm leading-relaxed text-foreground/85">
              <Phrases text="人の心の機微を捉える洞察" />
            </span>
          </li>
          {approachSteps.map((step, i) => (
            <Fragment key={step.label}>
              <li aria-hidden="true" className="flex justify-center text-primary lg:items-center">
                <ArrowRight className="size-5 rotate-90 lg:rotate-0" />
              </li>
              <li className={`flex flex-col gap-1 p-5 ${i === 1 ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                <span className={`text-xs font-bold ${i === 1 ? 'text-primary-foreground' : 'text-primary'}`}>{`STEP ${i + 1}`}</span>
                <span className="text-lg font-bold">{step.label}</span>
                <span className="phrase-break text-sm leading-relaxed">{step.body}</span>
              </li>
            </Fragment>
          ))}
        </ol>
      </section>

      <section aria-labelledby="approach-menus" className="flex flex-col gap-6">
        <div id="approach-menus">
          <SubHeading>ユーザーリサーチを起点に機能する、4つのサービスメニュー</SubHeading>
        </div>
        <ul className="grid gap-4 md:grid-cols-2">
          {serviceMenus.map((menu) => (
            <li key={menu.no} className="flex flex-col gap-3 border bg-background p-6">
              <span className="text-xs font-bold text-primary">{`${menu.no}｜${menu.consult}`}</span>
              <h3 className="text-lg leading-snug font-bold">
                <Phrases text={menu.title} />
              </h3>
              <p className="border-t pt-3 text-sm leading-7 text-foreground/85">
                <NoOrphan tail={4}>{researchRoles[menu.no]}</NoOrphan>
              </p>
            </li>
          ))}
        </ul>
        <TextLink href="/approach/services">支援領域とメニューの詳細を見る</TextLink>
      </section>
    </>
  )
}

export function ServicesPage() {
  return (
    <>
      <section aria-labelledby="menus" className="flex flex-col gap-6">
        <div id="menus">
          <SubHeading>注力テーマ×支援領域</SubHeading>
        </div>
        <p className="prose-width leading-8">
          <NoOrphan>{'ウェルビーイング × サステナビリティを経済価値につなげる方針を定め、お客さま・社員・パートナーとの取り組みを支援します。リサーチは方針を深めるために活用し、方針立案ディスカッションから具体的な実践まで伴走します。'}</NoOrphan>
        </p>
        <ServiceSystem />
        <TextLink href="/lab/cases">事例を見る</TextLink>
      </section>

    </>
  )
}

export function ProcessPage() {
  return (
    <>
      <div className="flex flex-col gap-6">
        <SubHeading>構想 → 実証 → 実装・自走</SubHeading>
        <p className="prose-width leading-8">
          <NoOrphan>{'変革は、RFPの前の「壁打ち」から始まります。方針立案のディスカッションで論点をそろえ、顧客と社員の理解をもとに構想を描き、小さく試して事業の場で成果を証明し、最後は社内で回せる状態まで。各フェーズで、NODEがすることとクライアントの状態、そして小さく始めるためのメニューをご覧いただけます。'}</NoOrphan>
        </p>
      </div>
      <ProcessStepper />
      <RelatedCaseCards ids={['sumitomo', 'jt', 'tokyu']} title="構想から自走までを伴走した事例" />
    </>
  )
}

export function HowWeWorkPage() {
  return (
    <>
      <section aria-labelledby="organization" className="flex flex-col gap-6">
        <div id="organization">
          <SubHeading>オープンコミュニティ型ファーム ― 支援を実現する組織形態</SubHeading>
        </div>
        <OpenCommunityContent />
        <TextLink href="/community">ともにゆく仲間（Community）を見る</TextLink>
      </section>

      <section aria-labelledby="strengths" className="flex flex-col gap-6">
        <div id="strengths">
          <SubHeading>NODEならではの3つの強み</SubHeading>
        </div>
        <StrengthsContent />
      </section>

      <RelatedCaseCards ids={['istyle', 'sumitomo', 'jt']} title="組織を越えた共創で生まれた事例" />
    </>
  )
}
