import type { Metadata } from 'next'
import { ContactForm } from '@/components/sections/contact-form'
import { Container, PageBanner, PageTitle } from '@/components/site/ui-parts'

export const metadata: Metadata = {
  title: 'Contact ― お問い合わせ | 株式会社NODE',
  description: '株式会社NODEへのお問い合わせはこちらから。',
}

export default function ContactPage() {
  return (
    <>
      <PageBanner en="Contact" sub="お問い合わせ" image="/images/banner-community.jpeg" />
      <Container className="flex max-w-3xl flex-col gap-12 py-14">
        <PageTitle title="お問い合わせ" lead="NODEへのお問い合わせは、以下のフォームよりお送りください。" />
        <ContactForm />
      </Container>
    </>
  )
}
