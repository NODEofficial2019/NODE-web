import { permanentRedirect } from 'next/navigation'
import { getSection, sectionLanding } from '@/lib/sitemap'

export default function PurposeIndex() {
  permanentRedirect(sectionLanding(getSection('purpose')))
}
