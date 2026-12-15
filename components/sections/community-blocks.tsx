import { ExternalLink } from 'lucide-react'
import { communityGroups } from '@/lib/content'
import { ContentBlock } from '@/components/site/ui-parts'

export function MemberList({ groupId }: { groupId: string }) {
  const group = communityGroups.find((g) => g.id === groupId)
  if (!group) return null
  return (
    <ul className="flex flex-col border-t">
      {group.members.map((m) => (
        <li key={m.name} className="flex flex-col gap-1 border-b py-5 sm:flex-row sm:gap-8">
          <span className="shrink-0 font-bold sm:w-64">{m.name}</span>
          <span className="text-sm leading-relaxed text-muted-foreground">{m.role}</span>
        </li>
      ))}
    </ul>
  )
}

export function WellLivingContent() {
  return (
    <ContentBlock>
      <h3 className="text-xl font-bold">Well-living LAB</h3>
      <p className="leading-relaxed">
        “すべての人が活きる社会へ”。社会課題に向き合う起業家とつながり、学び合う場として、NODEの事業とは切り分けて社会起業家のネットワークを育てています。企業の変革と社会の変革、その両方に関わり続けることが、私たちのビジョン「人と人との意思をつなぎ、社会を変える」の実践です。
      </p>
      <a
        href="https://well-living-lab.life/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full max-w-xs items-center justify-center gap-3 bg-secondary px-8 py-3 text-sm text-secondary-foreground transition-opacity hover:opacity-85"
      >
        Well-living LAB 公式サイトへ
        <ExternalLink className="size-4" aria-hidden="true" />
        <span className="sr-only">（新しいタブで開きます）</span>
      </a>
      <p className="text-xs text-muted-foreground">well-living-lab.life</p>
    </ContentBlock>
  )
}
