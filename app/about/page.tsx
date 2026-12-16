import type { Metadata } from 'next'
import { Container, PageBanner } from '@/components/site/ui-parts'
import { AboutMembers, AboutMessage, AboutProfile, AboutValues } from '@/components/sections/about-blocks'

export const metadata: Metadata = {
  title: 'About ― NODEについて | 株式会社NODE',
  description: '株式会社NODEの理念（VISION・MISSION・CULTURE）、代表メッセージ、メンバー、会社概要をご紹介します。',
}

export default function AboutPage() {
  return (
    <>
      <PageBanner en="About" sub="NODEについて" image="/images/banner-about.jpeg" />
      <Container className="flex flex-col gap-20 py-16 md:gap-28 md:py-24">
        <AboutValues />
        <AboutMessage />
        <AboutMembers />
        <AboutProfile />
      </Container>
    </>
  )
}
