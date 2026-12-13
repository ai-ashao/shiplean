import { createFileRoute } from '@tanstack/react-router'
import { LegalDocumentPage } from '@/components/legal-document-page'
import { buildLegalDocument } from '@/lib/legal'
import { localizedPageHead } from '@/lib/seo'
import { legalProfile } from '@/modules/legal-profile'

export const Route = createFileRoute('/privacy-policy')({
  head: () =>
    localizedPageHead({
      pageId: 'privacy',
      locale: 'en',
      title: 'Privacy Policy',
      description: buildLegalDocument('privacy', legalProfile).description,
    }),
  component: PrivacyPolicyPage,
})

function PrivacyPolicyPage() {
  return <LegalDocumentPage kind="privacy" profile={legalProfile} />
}
