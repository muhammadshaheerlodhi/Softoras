import LegalDoc from '@/components/legal/legal-doc'
import { LEGAL_EFFECTIVE_DATE, termsSections } from '@/content/legal'

export const metadata = {
  title: 'Terms of Use',
  description:
    'Terms of Use for Softoras websites, subscriptions, and services, offered in collaboration with AAM IT Consulting LLC.',
}

export default function TermsPage() {
  return (
    <LegalDoc
      kicker="Legal"
      title="Terms of Use"
      summary="These site and service terms cover Softoras websites, SaaS subscriptions, and professional services. Softoras operates in collaboration with AAM IT Consulting LLC. You can cancel subscriptions at any time."
      effectiveDate={LEGAL_EFFECTIVE_DATE}
      sections={termsSections}
      relatedHref="/privacy"
      relatedLabel="Privacy Policy"
    />
  )
}
