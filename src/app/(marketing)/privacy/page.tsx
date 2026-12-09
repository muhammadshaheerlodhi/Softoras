import LegalDoc from '@/components/legal/legal-doc'
import { LEGAL_EFFECTIVE_DATE, privacySections } from '@/content/legal'

export const metadata = {
  title: 'Privacy Policy',
  description:
    'How Softoras, in collaboration with AAM IT Consulting LLC, collects, uses, and protects personal information.',
}

export default function PrivacyPage() {
  return (
    <LegalDoc
      kicker="Legal"
      title="Privacy Policy"
      summary="This policy describes how Softoras handles personal information across our websites, products, and services. Softoras operates in collaboration with AAM IT Consulting LLC."
      effectiveDate={LEGAL_EFFECTIVE_DATE}
      sections={privacySections}
      relatedHref="/terms"
      relatedLabel="Terms of Use"
    />
  )
}
