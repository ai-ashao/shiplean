import { createFileRoute } from '@tanstack/react-router'
import { LegalDocumentPage } from '@/components/legal-document-page'
import { buildLegalDocument } from '@/lib/legal'
import { localizedPageHead } from '@/lib/seo'
import { legalProfile } from '@/modules/legal-profile'

export const Route = createFileRoute('/terms-of-service')({
  head: () =>
    localizedPageHead({
      pageId: 'terms',
      locale: 'en',
      title: 'Terms of Service',
      description: buildLegalDocument('terms', legalProfile).description,
    }),
  component: TermsOfServicePage,
})

function TermsOfServicePage() {
  return <LegalDocumentPage kind="terms" profile={legalProfile} />
}
